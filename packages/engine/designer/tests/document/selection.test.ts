import '../fixtures/window'
import { Designer } from '../../src/designer/designer'
import { Project } from '../../src/project/project'
import formSchema from '../fixtures/schema/form'

const mockCreateSettingEntry = vi.fn()
vi.mock('../../src/designer/designer', () => {
  return {
    Designer: vi.fn().mockImplementation(function () {
      return {
        getComponentMeta() {
          return {
            getMetadata() {
              return { configure: { advanced: null } }
            },
            get advanced() {
              return {}
            },
          }
        },
        transformProps(props) {
          return props
        },
        createSettingEntry: mockCreateSettingEntry,
        postEvent() {},
        config: { get() {} },
        events: { on() {}, off() {}, emit() {} },
      }
    }),
  }
})

let designer = null
beforeAll(() => {
  designer = new Designer({})
})

describe('Selection', () => {
  it('common methods', () => {
    const project = new Project(designer, {
      componentsTree: [formSchema],
    })
    project.open()
    expect(project).toBeTruthy()
    const { currentDocument } = project
    const { nodesMap, selection } = currentDocument!
    const selectionChangeHandler = vi.fn()
    selection.onSelectionChange(selectionChangeHandler)

    selection.select('form')
    expect(selectionChangeHandler).toHaveBeenCalledTimes(1)
    expect(selection.selected).toEqual(['form'])
    selectionChangeHandler.mockClear()

    selection.select('form')
    expect(selectionChangeHandler).toHaveBeenCalledTimes(0)
    expect(selection.selected).toEqual(['form'])

    selection.select('node_k1ow3cbj')
    expect(selectionChangeHandler).toHaveBeenCalledTimes(1)
    expect(selectionChangeHandler.mock.calls[0][0]).toEqual(['node_k1ow3cbj'])
    expect(selection.selected).toEqual(['node_k1ow3cbj'])
    selectionChangeHandler.mockClear()

    selection.selectAll(['node_k1ow3cbj', 'form'])
    expect(selectionChangeHandler).toHaveBeenCalledTimes(1)
    expect(selectionChangeHandler.mock.calls[0][0]).toEqual([
      'node_k1ow3cbj',
      'form',
    ])
    expect(selection.selected).toEqual(['node_k1ow3cbj', 'form'])
    selectionChangeHandler.mockClear()

    selection.remove('node_k1ow3cbj_fake')
    selection.remove('node_k1ow3cbj')
    expect(selectionChangeHandler).toHaveBeenCalledTimes(1)
    expect(selectionChangeHandler.mock.calls[0][0]).toEqual(['form'])
    expect(selection.selected).toEqual(['form'])
    selectionChangeHandler.mockClear()

    selection.clear()
    expect(selectionChangeHandler).toHaveBeenCalledTimes(1)
    expect(selectionChangeHandler.mock.calls[0][0]).toEqual([])
    expect(selection.selected).toEqual([])
    selectionChangeHandler.mockClear()

    // clear with nothing selected fires no event
    selection.clear()
    expect(selectionChangeHandler).toHaveBeenCalledTimes(0)
    expect(selection.selected).toEqual([])
    selectionChangeHandler.mockClear()
  })

  it('add', () => {
    const project = new Project(designer, {
      componentsTree: [formSchema],
    })
    project.open()
    expect(project).toBeTruthy()
    const { currentDocument } = project
    const { nodesMap, selection } = currentDocument!
    const selectionChangeHandler = vi.fn()
    selection.onSelectionChange(selectionChangeHandler)

    selection.add('form')
    expect(selectionChangeHandler).toHaveBeenCalledTimes(1)
    expect(selectionChangeHandler.mock.calls[0][0]).toEqual(['form'])
    expect(selection.selected).toEqual(['form'])
    selectionChangeHandler.mockClear()

    // Adding the same node again fires no event
    selection.add('form')
    expect(selectionChangeHandler).toHaveBeenCalledTimes(0)
    expect(selection.selected).toEqual(['form'])
    selectionChangeHandler.mockClear()

    selection.add('form2')
    expect(selectionChangeHandler).toHaveBeenCalledTimes(1)
    expect(selectionChangeHandler.mock.calls[0][0]).toEqual(['form', 'form2'])
    expect(selection.selected).toEqual(['form', 'form2'])
    selectionChangeHandler.mockClear()
  })

  it('selectAll with ids that do not exist', () => {
    const project = new Project(designer, {
      componentsTree: [formSchema],
    })
    project.open()
    expect(project).toBeTruthy()
    const { currentDocument } = project
    const { nodesMap, selection } = currentDocument!

    selection.selectAll(['form', 'node_k1ow3cbj', 'form2'])

    expect(selection.selected).toEqual(['form', 'node_k1ow3cbj'])
  })

  it('dispose - keeps selected nodes that were not removed', () => {
    const project = new Project(designer, {
      componentsTree: [formSchema],
    })
    project.open()
    expect(project).toBeTruthy()
    const { currentDocument } = project
    const { nodesMap, selection } = currentDocument!

    selection.selectAll(['form', 'node_k1ow3cbj'])

    const selectionChangeHandler = vi.fn()
    selection.onSelectionChange(selectionChangeHandler)
    selection.dispose()

    expect(selectionChangeHandler).not.toHaveBeenCalled()
  })

  it('containsNode', () => {
    const project = new Project(designer, {
      componentsTree: [formSchema],
    })
    project.open()
    expect(project).toBeTruthy()
    const { currentDocument } = project
    const { nodesMap, selection } = currentDocument!
    const selectionChangeHandler = vi.fn()
    selection.onSelectionChange(selectionChangeHandler)

    selection.select('form')
    expect(selectionChangeHandler).toHaveBeenCalledTimes(1)
    expect(selectionChangeHandler.mock.calls[0][0]).toEqual(['form'])
    expect(selection.selected).toEqual(['form'])
    expect(selection.has('form')).toBe(true)
    expect(selection.containsNode(currentDocument?.getNode('form'))).toBe(true)
    expect(
      selection.containsNode(currentDocument?.getNode('node_k1ow3cbj')),
    ).toBe(true)
    expect(selection.containsNode(currentDocument?.getNode('page'))).toBe(false)
    expect(selection.getNodes()).toEqual([currentDocument?.getNode('form')])
    selectionChangeHandler.mockClear()

    selection.add('node_k1ow3cbj')
    expect(selection.selected).toEqual(['form', 'node_k1ow3cbj'])
    expect(selection.getTopNodes()).toEqual([currentDocument?.getNode('form')])
    expect(selection.getTopNodes(true)).toEqual([
      currentDocument?.getNode('form'),
    ])
  })

  it('containsNode - excludeRoot: true', () => {
    const project = new Project(designer, {
      componentsTree: [formSchema],
    })
    project.open()
    expect(project).toBeTruthy()
    const { currentDocument } = project
    const { nodesMap, selection } = currentDocument!
    const selectionChangeHandler = vi.fn()
    selection.onSelectionChange(selectionChangeHandler)

    selection.select('page')
    expect(selectionChangeHandler).toHaveBeenCalledTimes(1)
    expect(selectionChangeHandler.mock.calls[0][0]).toEqual(['page'])
    expect(selection.selected).toEqual(['page'])
    expect(selection.has('page')).toBe(true)
    expect(selection.containsNode(currentDocument?.getNode('form'))).toBe(true)
    expect(selection.containsNode(currentDocument?.getNode('form'), true)).toBe(
      false,
    )
    selectionChangeHandler.mockClear()
  })

  it('onSelectionChange disposer stops change events', () => {
    const project = new Project(designer, {
      componentsTree: [formSchema],
    })
    project.open()
    expect(project).toBeTruthy()
    const { currentDocument } = project
    const { nodesMap, selection } = currentDocument!
    const selectionChangeHandler = vi.fn()
    const dispose = selection.onSelectionChange(selectionChangeHandler)

    selection.select('form')
    expect(selectionChangeHandler).toHaveBeenCalledTimes(1)
    expect(selectionChangeHandler.mock.calls[0][0]).toEqual(['form'])
    selectionChangeHandler.mockClear()

    // After dispose, selected is updated but no change event fires
    dispose()
    selection.select('page')
    expect(selectionChangeHandler).toHaveBeenCalledTimes(0)
    expect(selection.selected).toEqual(['page'])
    selectionChangeHandler.mockClear()
  })

  it('getNodes', () => {
    const project = new Project(designer, {
      componentsTree: [formSchema],
    })
    project.open()
    const { currentDocument } = project
    const { selection } = currentDocument!

    selection.selectAll(['form', 'node_k1ow3cbj', 'form2'])

    // form2 is not a valid node
    expect(selection.getNodes()).toHaveLength(2)
  })

  it('getTopNodes - BeforeOrAfter', () => {
    const project = new Project(designer, {
      componentsTree: [formSchema],
    })
    project.open()
    const { currentDocument } = project
    const { selection } = currentDocument!

    selection.selectAll(['node_k1ow3cbj', 'node_k1ow3cbo'])

    expect(selection.getTopNodes()).toHaveLength(2)
  })
  it('getTopNodes', () => {
    const project = new Project(designer, {
      componentsTree: [formSchema],
    })
    project.open()
    const { currentDocument } = project
    const { selection } = currentDocument!

    selection.selectAll([
      'node_k1ow3cbj',
      'node_k1ow3cbo',
      'form',
      'node_k1ow3cbl',
      'form2',
    ])

    // form2 is not a valid node, and node_k1ow3cbj is a child node of form
    expect(selection.getTopNodes()).toHaveLength(1)
  })
})
