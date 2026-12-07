import { globalLocale } from '@cdlab996/lowcode-editor-core'
import type { Tree } from '../src/controllers/tree'
import type TreeNode from '../src/controllers/tree-node'
import { pageSchema, createTree as setup } from './context'

const ids = (nodes: TreeNode[] | null) => nodes?.map((n) => n.nodeId)

describe('Tree built from a document', () => {
  it('roots at the focus node of the current document', () => {
    const { tree, doc } = setup()
    expect(tree.id).toBe(doc.id)
    expect(tree.root?.nodeId).toBe('root')
    expect(tree.root?.isRoot()).toBe(true)
    expect(tree.root?.parent).toBeNull()
  })

  it('lists children in document order', () => {
    const { tree, treeNodeOf } = setup()
    expect(ids(tree.root!.children)).toEqual(['div', 'card'])
    expect(ids(treeNodeOf('div').children)).toEqual(['text1', 'text2'])
    expect(treeNodeOf('text1').parent).toBe(treeNodeOf('div'))
    expect(treeNodeOf('text1').depth).toBe(treeNodeOf('div').depth + 1)
  })

  it('keeps one TreeNode per node', () => {
    const { tree, nodeOf, treeNodeOf } = setup()
    const div = treeNodeOf('div')
    expect(tree.getTreeNode(nodeOf('div'))).toBe(div)
    expect(tree.getTreeNodeById('div')).toBe(div)
    expect(tree.root!.children![0]).toBe(div)
  })

  it.each([
    ['the meta title', 'text1', 'en-US', 'Text'],
    ['the meta title', 'text1', 'zh-CN', 'Text title'],
    ['the schema title', 'text2', 'zh-CN', 'Second'],
    ['the component name', 'card', 'zh-CN', 'Card'],
  ])('labels a node with %s (%s, %s)', (_, id, locale, label) => {
    const previous = globalLocale.getLocale()
    globalLocale.setLocale(locale)
    try {
      const { treeNodeOf } = setup()
      expect(treeNodeOf(id).titleLabel).toBe(label)
    } finally {
      globalLocale.setLocale(previous)
    }
  })

  it('sets and clears the title label through the title prop', () => {
    const { treeNodeOf, nodeOf } = setup()
    const card = treeNodeOf('card')
    const changed = vi.fn()
    card.onTitleLabelChanged(changed)

    card.setTitleLabel('My card')
    expect(card.titleLabel).toBe('My card')
    expect(nodeOf('card').getExtraPropValue('title')).toBe('My card')
    expect(changed).toHaveBeenCalled()

    changed.mockClear()
    card.setTitleLabel('My card')
    expect(changed).not.toHaveBeenCalled()

    card.setTitleLabel('')
    expect(card.titleLabel).toBe('Card')
  })
})

describe('TreeNode state', () => {
  it('expands only expandable nodes; the root is always expanded', () => {
    const { tree, treeNodeOf } = setup()
    expect(tree.root!.expanded).toBe(true)

    const div = treeNodeOf('div')
    const card = treeNodeOf('card')
    expect(div.expandable).toBe(true)
    expect(div.expanded).toBe(false)
    expect(card.expandable).toBe(false)

    const onExpanded = vi.fn()
    div.onExpandedChanged(onExpanded)
    div.setExpanded(true)
    card.setExpanded(true)
    expect(div.expanded).toBe(true)
    expect(onExpanded).toHaveBeenCalledWith(true)
    expect(card.expanded).toBe(false)
  })

  it('expands the parents of a node', () => {
    const { treeNodeOf } = setup()
    treeNodeOf('text1').expand(true)
    expect(treeNodeOf('div').expanded).toBe(true)
  })

  it('expands all ancestors and all descendants, and collapses them', () => {
    const { tree, treeNodeOf } = setup()
    tree.expandAllAncestors(treeNodeOf('text2'))
    expect(treeNodeOf('div').expanded).toBe(true)

    tree.collapseAllDecendants(tree.root)
    expect(treeNodeOf('div').expanded).toBe(false)

    tree.expandAllDecendants(tree.root)
    expect(treeNodeOf('div').expanded).toBe(true)
  })

  it('expands the ancestors of a selected node id', () => {
    const { tree, treeNodeOf } = setup()
    treeNodeOf('text1')
    tree.setNodeSelected('text1')
    expect(treeNodeOf('div').expanded).toBe(true)
    // an unknown id is ignored
    expect(() => tree.setNodeSelected('missing')).not.toThrow()
  })

  it('hides a node and follows the visibility of the document', () => {
    const { treeNodeOf, nodeOf } = setup()
    const card = treeNodeOf('card')
    const onHidden = vi.fn()
    card.onHiddenChanged(onHidden)

    card.setHidden(true)
    expect(nodeOf('card').visible).toBe(false)
    expect(card.hidden).toBe(true)
    expect(onHidden).toHaveBeenCalledWith(true)

    onHidden.mockClear()
    nodeOf('card').visible = true
    expect(card.hidden).toBe(false)
    expect(onHidden).toHaveBeenCalledWith(false)
  })

  it('locks a node, which can no longer expand', () => {
    const { treeNodeOf } = setup()
    const div = treeNodeOf('div')
    const onLocked = vi.fn()
    div.onLockedChanged(onLocked)
    div.setExpanded(true)

    div.setLocked(true)
    expect(div.locked).toBe(true)
    expect(div.expandable).toBe(false)
    expect(div.expanded).toBe(false)
    expect(onLocked).toHaveBeenCalledWith(true)

    div.setLocked(false)
    expect(div.locked).toBe(false)
    expect(div.expanded).toBe(true)
  })

  it('selects one node or adds to the selection', () => {
    const { treeNodeOf, doc } = setup()
    treeNodeOf('text1').select(false)
    expect(treeNodeOf('text1').selected).toBe(true)

    treeNodeOf('card').select(true)
    expect(treeNodeOf('text1').selected).toBe(true)
    expect(treeNodeOf('card').selected).toBe(true)

    treeNodeOf('div').select(false)
    expect(doc.selection.selected).toEqual(['div'])
    expect(treeNodeOf('card').selected).toBe(false)
  })

  it('reports the node the document is detecting', () => {
    const { treeNodeOf, doc, nodeOf } = setup()
    expect(treeNodeOf('card').detecting).toBe(false)
    doc.detecting.capture('card')
    expect(treeNodeOf('card').detecting).toBe(true)
    expect(treeNodeOf('div').detecting).toBe(false)
    doc.detecting.release('card')
    expect(treeNodeOf('card').detecting).toBe(false)
  })

  it('flags conditional and loop nodes', () => {
    const schema = pageSchema()
    Object.assign(schema.children![1], { condition: false, loop: [1, 2] })
    const { treeNodeOf } = setup(schema)
    expect(treeNodeOf('card').condition).toBe(true)
    expect(treeNodeOf('card').loop).toBe(true)
    expect(treeNodeOf('div').condition).toBe(false)
    expect(treeNodeOf('div').loop).toBe(false)
  })

  it('notifies condition and loop changes of the document', () => {
    const { treeNodeOf, nodeOf } = setup()
    const card = treeNodeOf('card')
    const onCondition = vi.fn()
    const onLoop = vi.fn()
    card.onConditionChanged(onCondition)
    card.onLoopChanged(onLoop)

    nodeOf('card').setExtraPropValue('condition', false)
    nodeOf('card').setExtraPropValue('loop', [1])
    expect(onCondition).toHaveBeenCalledWith(true)
    expect(onLoop).toHaveBeenCalledWith(true)
  })

  it('exposes slots as tree nodes', () => {
    const schema = pageSchema()
    schema.children![1].props = {
      header: {
        type: 'JSSlot',
        value: [{ componentName: 'Text', id: 'slotText', props: {} }],
      },
    }
    const { treeNodeOf } = setup(schema)
    const card = treeNodeOf('card')
    expect(card.hasSlots()).toBe(true)
    expect(card.expandable).toBe(true)
    expect(card.slots).toHaveLength(1)
    const [slot] = card.slots
    expect(slot.node.isSlotNode).toBe(true)
    expect(ids(slot.children)).toEqual(['slotText'])
    expect(card.slots[0]).toBe(slot)
  })

  it('stores the filter result and notifies it', () => {
    const { treeNodeOf } = setup()
    const card = treeNodeOf('card')
    const onFilter = vi.fn()
    const dispose = card.onFilterResultChanged(onFilter)
    const result = {
      filterWorking: true,
      matchChild: false,
      matchSelf: true,
      keywords: 'C',
    }
    card.setFilterReult(result)
    expect(card.filterReult).toBe(result)
    expect(onFilter).toHaveBeenCalledTimes(1)

    dispose()
    card.setFilterReult(result)
    expect(onFilter).toHaveBeenCalledTimes(1)
  })
})

describe('Tree change notification', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['requestAnimationFrame'] })
  })
  afterEach(() => {
    vi.useRealTimers()
  })

  it('calls its listeners once per frame', () => {
    const { tree, treeNodeOf } = setup()
    const onChange = vi.fn()
    const dispose = tree.onChange(onChange)

    treeNodeOf('div').setExpanded(true)
    treeNodeOf('div').setExpanded(false)
    expect(onChange).not.toHaveBeenCalled()
    vi.advanceTimersToNextFrame()
    expect(onChange).toHaveBeenCalledTimes(1)

    dispose()
    treeNodeOf('div').setExpanded(true)
    vi.advanceTimersToNextFrame()
    expect(onChange).toHaveBeenCalledTimes(1)
  })
})

describe('Tree following document changes', () => {
  function expandableSpy(tree: Tree, id: string) {
    const spy = vi.fn()
    tree.getTreeNodeById(id)!.onExpandableChanged(spy)
    return spy
  }

  it('inserts a node', () => {
    const { tree, doc, nodeOf, treeNodeOf } = setup()
    treeNodeOf('card')
    const onExpandable = expandableSpy(tree, 'card')

    doc.insertNode(nodeOf('card'), {
      componentName: 'Text',
      id: 'inserted',
      props: {},
    })
    expect(ids(treeNodeOf('card').children)).toEqual(['inserted'])
    expect(treeNodeOf('card').expandable).toBe(true)
    expect(onExpandable).toHaveBeenCalledWith(true)
  })

  it('removes a node and releases its tree node', () => {
    const { tree, nodeOf, treeNodeOf } = setup()
    treeNodeOf('text1')
    treeNodeOf('div')
    const onExpandable = expandableSpy(tree, 'div')

    nodeOf('text1').remove()
    expect(ids(treeNodeOf('div').children)).toEqual(['text2'])
    expect(onExpandable).toHaveBeenCalled()
    expect(tree.getTreeNodeById('text1')).toBeUndefined()
  })

  it('releases the tree nodes of a removed subtree', () => {
    const { tree, nodeOf, treeNodeOf } = setup()
    treeNodeOf('text1')
    treeNodeOf('text2')

    nodeOf('div').remove()
    expect(ids(tree.root!.children)).toEqual(['card'])
    for (const id of ['div', 'text1', 'text2']) {
      expect(tree.getTreeNodeById(id)).toBeUndefined()
    }
  })

  it('moves a node to another parent', () => {
    const { nodeOf, treeNodeOf } = setup()
    const text1 = treeNodeOf('text1')

    nodeOf('card').insertAfter(nodeOf('text1'), undefined, false)
    expect(ids(treeNodeOf('div').children)).toEqual(['text2'])
    expect(ids(treeNodeOf('card').children)).toEqual(['text1'])
    expect(treeNodeOf('card').children![0]).toBe(text1)
    expect(text1.parent).toBe(treeNodeOf('card'))
  })

  it('moves a node within its parent', () => {
    const { nodeOf, treeNodeOf } = setup()
    nodeOf('div').insertBefore(nodeOf('text2'), nodeOf('text1'), false)
    expect(ids(treeNodeOf('div').children)).toEqual(['text2', 'text1'])
  })

  it('replaces a node', () => {
    const { tree, nodeOf, treeNodeOf } = setup()
    treeNodeOf('text1')

    nodeOf('text1').replaceWith({
      componentName: 'Card',
      id: 'replacement',
      props: {},
    })
    const replacement = nodeOf('div').children!.get(0)!
    expect(replacement.componentName).toBe('Card')
    expect(ids(treeNodeOf('div').children)).toEqual([replacement.id, 'text2'])
    expect(tree.getTreeNodeById('text1')).toBeUndefined()
  })

  it('drops every tree node when the document imports a schema', () => {
    const { tree, doc, treeNodeOf } = setup()
    const div = treeNodeOf('div')

    doc.importSchema(pageSchema())
    expect(tree.getTreeNodeById('div')).toBeUndefined()
    const fresh = treeNodeOf('div')
    expect(fresh).not.toBe(div)
    expect(ids(tree.root!.children)).toEqual(['div', 'card'])
  })

  it('notifies the root when the history cursor moves', () => {
    vi.useFakeTimers()
    try {
      const { tree, nodeOf, doc } = setup()
      const onExpandable = vi.fn()
      tree.root!.onExpandableChanged(onExpandable)

      // a history session closes after its time gap
      vi.advanceTimersByTime(2000)
      nodeOf('card').remove()
      vi.advanceTimersByTime(2000)
      onExpandable.mockClear()

      doc.history.back()
      expect(ids(tree.root!.children)).toEqual(['div', 'card'])
      expect(onExpandable).toHaveBeenCalled()
    } finally {
      vi.useRealTimers()
    }
  })
})
