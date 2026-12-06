import { afterEach, describe, expect, it } from 'vitest'
import type { MountedRenderer } from '../helpers/mount-renderer'
import {
  h,
  mountRenderer,
  settle,
  testComponent,
} from '../helpers/mount-renderer'

const boxSchema = { componentName: 'div', id: 'box', children: [] }

function createContainerStub(locked: boolean) {
  return {
    isLocked: locked,
    parent: null,
    export: () => boxSchema,
    getProp: () => null,
    getPropValue: () => undefined,
    isContainer: () => true,
    onChildrenChange: () => () => {},
    onPropChange: () => () => {},
  }
}

describe('empty container placeholder', () => {
  let mounted: MountedRenderer | undefined

  afterEach(() => {
    mounted?.destroy()
    mounted = undefined
  })

  async function placeholderText(locale: string, locked = false) {
    const node = createContainerStub(locked)
    mounted = await mountRenderer({
      schema: { componentName: 'Page', id: 'page', children: [boxSchema] },
      components: { div: 'div' },
      designMode: 'design',
      locale,
      getNode: ((id: string) => (id === 'box' ? node : null)) as never,
    })
    return mounted.el.querySelector('.lc-container-placeholder')?.textContent
  }

  it('follows the en-US locale', async () => {
    expect(await placeholderText('en-US')).toBe(
      'Drag and drop components or templates here',
    )
  })

  it('follows the zh-CN locale', async () => {
    expect(await placeholderText('zh-CN')).toBe('拖拽组件或模板到这里')
  })

  it('shows the locked message in the current locale', async () => {
    expect(await placeholderText('en-US', true)).toBe(
      'Locked elements and child elements cannot be edited',
    )
  })
})

describe('a component taking no placeholder', () => {
  let mounted: MountedRenderer | undefined

  afterEach(() => {
    mounted?.destroy()
    mounted = undefined
  })

  /** Mounts a container in the canvas, its meta with `component`. */
  async function mountContainer(component?: object) {
    let children: object[] = []
    const listeners: (() => void)[] = []
    const schema = () => ({
      componentName: 'XMenu',
      id: 'menu',
      props: { class: 'own' },
      children,
    })
    const node = {
      ...createContainerStub(false),
      componentMeta: { getMetadata: () => ({ configure: { component } }) },
      export: schema,
      onChildrenChange: (listener: () => void) => {
        listeners.push(listener)
        return () => {}
      },
    }
    let renders = 0
    const XMenu = testComponent({
      name: 'XMenu',
      render: ({ slots }) => {
        renders++
        const content = slots.default?.() as unknown as object[] | undefined
        return h(
          'ul',
          { id: 'menu', 'data-children': content ? content.length : 'no slot' },
          { default: () => content ?? [] } as never,
        )
      },
    })
    mounted = await mountRenderer({
      schema: {
        componentName: 'Page',
        id: 'page',
        state: { title: 'a' },
        children: [
          schema(),
          {
            componentName: 'p',
            id: 'text',
            children: { type: 'JSExpression', value: 'this.title' },
          },
        ],
      },
      components: { XMenu, li: 'li', p: 'p' },
      designMode: 'design',
      getNode: ((id: string) => (id === 'menu' ? node : null)) as never,
    })
    const menu = () => mounted!.el.querySelector<HTMLElement>('#menu')!
    return {
      menu,
      received: () => menu().dataset.children,
      renders: () => renders,
      placeholder: () => mounted!.el.querySelector('.lc-container-placeholder'),
      setChildren: async (value: object[]) => {
        children = value
        for (const listener of listeners) listener()
        await settle()
      },
    }
  }

  it('gets no slot when it is empty', async () => {
    const { received, placeholder } = await mountContainer({
      noPlaceholder: true,
    })
    expect(placeholder()).toBeNull()
    expect(received()).toBe('no slot')
  })

  it('gets its children as they come and go', async () => {
    const { menu, received, placeholder, setChildren } = await mountContainer({
      noPlaceholder: true,
    })
    await setChildren([{ componentName: 'li', id: 'item', children: 'Item' }])
    expect(received()).toBe('1')
    expect(menu().textContent).toBe('Item')
    await setChildren([])
    expect(received()).toBe('no slot')
    expect(placeholder()).toBeNull()
  })

  it('is marked while it is empty', async () => {
    const { menu, setChildren } = await mountContainer({ noPlaceholder: true })
    expect(menu().className).toBe('own lc-container-empty')
    await setChildren([{ componentName: 'li', id: 'item', children: 'Item' }])
    expect(menu().className).toBe('own')
    await setChildren([])
    expect(menu().className).toBe('own lc-container-empty')
  })

  it('gets no placeholder for children that render nothing', async () => {
    const { menu, setChildren } = await mountContainer({
      noPlaceholder: true,
    })
    await setChildren([{ componentName: 'li', id: 'item', condition: false }])
    expect(menu().innerHTML).toBe('')
  })

  it('is not updated by a render of its parent', async () => {
    const { renders } = await mountContainer({ noPlaceholder: true })
    expect(renders()).toBe(1)
    mounted!.scope.title = 'b'
    await settle()
    expect(mounted!.el.querySelector('p')?.textContent).toBe('b')
    expect(renders()).toBe(1)
  })

  it.each([undefined, {}, { isContainer: true }])(
    'others keep the placeholder (%o)',
    async (component) => {
      const { received, placeholder } = await mountContainer(component)
      expect(placeholder()).not.toBeNull()
      expect(received()).toBe('1')
    },
  )
})
