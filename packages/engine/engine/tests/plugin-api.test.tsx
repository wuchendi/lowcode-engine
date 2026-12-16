import 'designer/tests/fixtures/window'
import { IPublicEnumTransformStage } from '@cdlab996/lowcode-types'
import { act, render } from '@testing-library/react'
import type { Engine } from '../src'
import { createEngine, observer } from '../src'

// Replaced by the engine's build
vi.hoisted(() => Object.assign(globalThis, { VERSION_PLACEHOLDER: 'test' }))

vi.stubGlobal(
  'ResizeObserver',
  class {
    observe() {}
    unobserve() {}
    disconnect() {}
  },
)

/** What a plugin can do with the models that no plugin here does. */
describe('the models a plugin gets', () => {
  let engine: Engine

  beforeEach(async () => {
    engine = createEngine({ container: document.createElement('div') })
    await engine.start()
    await engine.material.setAssets({
      version: '1',
      packages: [],
      components: [
        {
          componentName: 'Box',
          configure: {
            component: {
              isContainer: true,
              nestingRule: { parentWhitelist: ['Page'] },
            },
            props: [
              {
                type: 'group',
                name: 'group',
                title: 'Group',
                items: [{ name: 'content', setter: 'StringSetter' }],
              },
            ],
          },
        },
        {
          componentName: 'Dialog',
          configure: { component: { isContainer: true, isModal: true } },
        },
        { componentName: 'Text' },
      ],
    } as never)
    engine.project.openDocument({
      componentName: 'Page',
      id: 'page',
      fileName: 'home',
      children: [
        {
          componentName: 'Box',
          id: 'box',
          props: {
            content: {
              type: 'JSSlot',
              value: [{ componentName: 'Text', id: 'inSlot' }],
            },
          },
          children: [{ componentName: 'Text', id: 'text' }],
        },
        { componentName: 'Dialog', id: 'dialog' },
      ],
    })
  })
  afterEach(() => engine.dispose())

  const doc = () => engine.project.currentDocument!
  const node = (id: string) => doc().getNodeById(id)!
  const names = () =>
    node('page').children!.map(({ componentName }) => componentName)

  it('tells the kinds of nodes apart', () => {
    const kinds = (id: string) => {
      const { isPageNode, isComponentNode, isModalNode, isLeafNode } = node(id)
      return { isPageNode, isComponentNode, isModalNode, isLeafNode }
    }
    const none = {
      isPageNode: false,
      isComponentNode: false,
      isModalNode: false,
      isLeafNode: false,
    }
    expect(kinds('page')).toEqual({ ...none, isPageNode: true })
    expect(kinds('box')).toEqual(none)
    expect(kinds('dialog')).toEqual({ ...none, isModalNode: true })
    expect(node('box').getRect()).toBeNull()
    expect(node('box').isRGLContainerNode).toBe(false)
    node('box').isRGLContainerNode = true
    expect(node('box').isRGLContainerNode).toBe(true)
  })

  it('replaces nodes', () => {
    node('page').replaceChild(node('dialog'), { componentName: 'Text' })
    expect(names()).toEqual(['Box', 'Text'])
    node('box').replaceWith({ componentName: 'Dialog' })
    expect(names()).toEqual(['Dialog', 'Text'])
  })

  it('reads the slot of a prop and the groups of the settings', () => {
    const content = node('box').getProp('content')!
    expect(content.slotNode!.children!.get(0)!.id).toBe('inSlot')
    const field = node('box').settingEntry.get('content')!
    expect(field.isGroup).toBe(false)
    expect((field.parent as typeof field).isGroup).toBe(true)
  })

  it('knows where a component may go, and the modals of the page', () => {
    const { componentMeta } = node('box')
    expect(componentMeta!.checkNestingUp(node('box'), node('page'))).toBe(true)
    expect(componentMeta!.checkNestingUp(node('box'), node('dialog'))).toBe(
      false,
    )
    const modals = doc().modalNodesManager!.getModalNodes()
    expect(modals.map(({ id }) => id)).toEqual(['dialog'])
  })

  it('goes to a point of the history and knows the saved one', () => {
    const { history } = doc()
    history.savePoint()
    expect(history.isSavePoint()).toBe(false)
    node('dialog').remove()
    expect(history.isSavePoint()).toBe(true)
    history.go(0)
    expect(names()).toEqual(['Box', 'Dialog'])
    expect(history.isSavePoint()).toBe(false)
  })

  it('finds the document of a file', () => {
    expect(engine.project.getDocumentByFileName('home')!.id).toBe(doc().id)
    expect(engine.project.getDocumentByFileName('none')).toBeNull()
  })

  it('waits for a value of the config, which takes several at once', async () => {
    const value = engine.config.onceGot('own')
    engine.config.setConfig({ own: 1, other: 2 })
    expect(await value).toBe(1)
    expect(engine.config.get('other')).toBe(2)
  })

  it('keeps preferences', () => {
    const preference = engine.config.getPreference()
    expect(preference.contains('width', 'test')).toBe(false)
    preference.set('width', 300, 'test')
    expect(preference.get('width', 'test')).toBe(300)
  })

  it('executes commands in a batch, and changes in a transaction', () => {
    engine.command.batchExecuteCommand([
      { name: 'node:remove', args: { nodeId: 'dialog' } },
      { name: 'node:remove', args: { nodeId: 'text' } },
    ])
    expect(names()).toEqual(['Box'])
    expect(node('box').isEmptyNode).toBe(true)
    engine.project.transaction(() => {
      node('box').setPropValue('a', 1)
      node('box').setPropValue('b', 2)
    })
    expect(
      node('box').exportSchema(IPublicEnumTransformStage.Save).props,
    ).toMatchObject({ a: 1, b: 2 })
  })

  it('renders an observer again when a model it read changes', async () => {
    const Pane = observer(() => (
      <p>
        {engine.project.currentDocument!.root!.children!.size} nodes,{' '}
        {engine.project.currentDocument!.selection.selected.join()} selected
      </p>
    ))
    const { container, unmount } = render(<Pane />)
    expect(container.textContent).toBe('2 nodes,  selected')
    await act(async () => {
      node('dialog').remove()
      node('box').select()
    })
    expect(container.textContent).toBe('1 nodes, box selected')
    unmount()
  })
})
