import { globalLocale } from '@cdlab996/lowcode-editor-core'
import type TreeNode from '../src/controllers/tree-node'
import { FilterType, matchTreeNode } from '../src/views/filter-tree'
import { createTree, pageSchema } from './context'

/*
 * The page: root > div (Div) > text1 (Text), text2 (Second); card (Card)
 * with a slot holding slotText (Text). card renders on a condition and in a
 * loop; text2 is locked; text1 is hidden.
 */
function setup() {
  const schema = pageSchema()
  const [div, card] = schema.children as any[]
  Object.assign(card, {
    condition: false,
    loop: [1],
    props: {
      header: {
        type: 'JSSlot',
        value: [{ componentName: 'Text', id: 'slotText', props: {} }],
      },
    },
  })
  div.children[1].isLocked = true
  div.children[0].hidden = true
  const context = createTree(schema)
  const all = ['root', 'div', 'text1', 'text2', 'card', 'slotText']
  const treeNodes = new Map<string, TreeNode>()
  for (const id of all) treeNodes.set(id, context.treeNodeOf(id))
  treeNodes.set('slot', context.treeNodeOf('card').slots[0])
  /** The ids of the nodes matching themselves. */
  const matched = () =>
    [...treeNodes]
      .filter(([, n]) => n.filterReult.filterWorking && n.filterReult.matchSelf)
      .map(([id]) => id)
  return { ...context, treeNodes, matched }
}

let previousLocale: string
beforeEach(() => {
  previousLocale = globalLocale.getLocale()
  globalLocale.setLocale('en-US')
})
afterEach(() => {
  globalLocale.setLocale(previousLocale)
})

describe('matchTreeNode', () => {
  it.each([
    ['a part of a title', 'ext', [], ['root', 'text1', 'slotText']],
    ['case-sensitively', 'text', [], ['root']],
    ['a whole title', 'Second', [], ['root', 'text2']],
    ['nothing', 'Missing', [], ['root']],
    ['conditional nodes', '', [FilterType.CONDITION], ['root', 'card']],
    ['loop nodes', '', [FilterType.LOOP], ['root', 'card']],
    ['locked nodes', '', [FilterType.LOCKED], ['root', 'text2']],
    ['hidden nodes', '', [FilterType.HIDDEN], ['root', 'text1']],
    [
      'any of the filter options',
      '',
      [FilterType.LOCKED, FilterType.HIDDEN],
      ['root', 'text1', 'text2'],
    ],
    [
      'a keyword and a filter option together',
      'Text',
      [FilterType.HIDDEN],
      ['root', 'text1'],
    ],
    ['no unknown filter option', '', ['UNKNOWN'], ['root']],
  ])('matches %s', (_, keywords, ops, expected) => {
    const { tree, matched } = setup()
    matchTreeNode(tree.root!, keywords, ops)
    expect(matched()).toEqual(expected)
  })

  it('reports whether a node or its descendants match', () => {
    const { tree, treeNodes } = setup()
    const card = treeNodes.get('card')!
    expect(matchTreeNode(card, 'Text', [])).toBe(true)
    expect(card.filterReult).toEqual({
      filterWorking: true,
      matchChild: true,
      matchSelf: false,
      keywords: 'Text',
    })
    expect(matchTreeNode(tree.root!, 'Missing', [])).toBe(true)
    expect(matchTreeNode(treeNodes.get('div')!, 'Missing', [])).toBe(false)
  })

  it('expands the nodes with a matching descendant', () => {
    const { tree, treeNodes } = setup()
    matchTreeNode(tree.root!, 'Second', [])
    expect(treeNodes.get('div')!.expanded).toBe(true)
    expect(treeNodes.get('card')!.expanded).toBe(false)

    matchTreeNode(tree.root!, 'Text', [])
    expect(treeNodes.get('card')!.expanded).toBe(true)
  })

  it('resets every node when the filter is empty', () => {
    const { tree, treeNodes } = setup()
    matchTreeNode(tree.root!, 'Text', [FilterType.HIDDEN])

    expect(matchTreeNode(tree.root!, '', [])).toBe(false)
    for (const node of treeNodes.values()) {
      expect(node.filterReult).toEqual({
        filterWorking: false,
        matchChild: false,
        matchSelf: false,
        keywords: '',
      })
    }
  })

  it('does not match a missing node', () => {
    expect(matchTreeNode(undefined as any, 'Text', [])).toBe(false)
  })
})
