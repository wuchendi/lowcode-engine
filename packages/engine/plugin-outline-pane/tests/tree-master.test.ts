import { GlobalEvent, IPublicEnumDragObjectType } from '@cdlab996/lowcode-types'
import { TreeMaster } from '../src/controllers/tree-master'
import { createContext, createTree, pageSchema } from './context'

/** Listener count of an engine event bus (wraps a node EventEmitter). */
const count = (bus: unknown, name: string): number =>
  (bus as any).eventEmitter.listenerCount(name)

function setup() {
  const context = createContext()
  const { designer, editor } = context
  // the subscriptions TreeMaster and its trees make, per event source
  const listeners = () => ({
    dragstart: count(designer.dragon.emitter, 'dragstart'),
    dragend: count(designer.dragon.emitter, 'dragend'),
    activeTracker: count((designer.activeTracker as any).emitter, 'change'),
    documentRemove: count(editor.eventBus, 'designer.document.remove'),
    importSchema: count(editor.eventBus, 'shell.document.importSchema'),
    nodeProp: count(editor.eventBus, GlobalEvent.Node.Prop.InnerChange),
  })
  return { ...context, listeners }
}

describe('TreeMaster trees', () => {
  it('has no tree without a document', () => {
    const { ctx } = setup()
    expect(new TreeMaster(ctx, {}).currentTree).toBeNull()
  })

  it('keeps one tree per document and follows the current one', () => {
    const { ctx, project } = setup()
    const docA = project.openDocument(pageSchema('rootA'))!
    const master = new TreeMaster(ctx, {})
    const treeA = master.currentTree!
    expect(treeA.id).toBe(docA.id)
    expect(master.currentTree).toBe(treeA)
    expect(treeA.root?.nodeId).toBe('rootA')

    const docB = project.openDocument(pageSchema('rootB'))!
    const treeB = master.currentTree!
    expect(treeB).not.toBe(treeA)
    expect(treeB.id).toBe(docB.id)
    expect(treeB.root?.nodeId).toBe('rootB')

    project.openDocument(docA.id)
    expect(master.currentTree).toBe(treeA)
  })

  it('drops the tree of a removed document', () => {
    const { ctx, project } = setup()
    const docA = project.openDocument(pageSchema('rootA'))!
    const master = new TreeMaster(ctx, {})
    const treeA = master.currentTree!
    project.openDocument(pageSchema('rootB'))
    const treeB = master.currentTree!
    const treeMap: Map<string, unknown> = (master as any).treeMap

    project.removeDocument(docA)
    expect(treeMap.has(treeA.id!)).toBe(false)
    expect(treeMap.get(treeB.id!)).toBe(treeB)
  })

  it('keeps the tree nodes of a document when another one imports a schema', () => {
    const { ctx, project } = setup()
    project.openDocument(pageSchema('rootA'))
    const master = new TreeMaster(ctx, {})
    const treeA = master.currentTree!
    const div = treeA.root!.children![0]

    const docB = project.openDocument(pageSchema('rootB'))!
    master.currentTree
    docB.importSchema(pageSchema('rootB'))
    expect(treeA.getTreeNodeById('div')).toBe(div)
  })
})

/** A drag of document nodes, as the designer's dragon emits it. */
const dragNodes = (
  innerDoc: { getNode(id: string): unknown },
  ...ids: string[]
) => ({
  type: IPublicEnumDragObjectType.Node,
  nodes: ids.map((id) => innerDoc.getNode(id)),
})

describe('TreeMaster following the canvas', () => {
  function withDocument() {
    const context = createTree()
    return {
      ...context,
      innerDoc: context.designer.project.currentDocument!,
    }
  }

  it('expands the parents of the active node and scrolls the boards to it', () => {
    const { designer, master, innerDoc, treeNodeOf } = withDocument()
    const board = { at: 'test', scrollToNode: vi.fn() }
    master.addBoard(board)

    designer.activeTracker.track(innerDoc.getNode('text1')!)
    expect(treeNodeOf('div').expanded).toBe(true)
    expect(treeNodeOf('text1').expanded).toBe(false)
    expect(board.scrollToNode).toHaveBeenCalledWith(
      treeNodeOf('text1'),
      undefined,
    )

    master.removeBoard(board)
    board.scrollToNode.mockClear()
    designer.activeTracker.track(innerDoc.getNode('card')!)
    expect(board.scrollToNode).not.toHaveBeenCalled()
  })

  it('expands the active node itself for a children location', () => {
    const { designer, innerDoc, treeNodeOf } = withDocument()
    const detail = { type: 'Children', index: 0 }
    designer.activeTracker.track({
      node: innerDoc.getNode('div')!,
      detail: detail as any,
    })
    expect(treeNodeOf('div').expanded).toBe(true)
  })

  it('collapses the selected nodes when a drag starts', () => {
    const { designer, doc, innerDoc, treeNodeOf } = withDocument()
    treeNodeOf('div').setExpanded(true)
    doc.selection.select('div')

    designer.dragon.emitter.emit('dragstart', {
      dragObject: dragNodes(innerDoc, 'div'),
    })
    expect(treeNodeOf('div').expanded).toBe(false)
  })

  it('reports the dragged components when a drag ends', () => {
    const { designer, doc, innerDoc, ctx } = withDocument()
    const emit = vi.spyOn(ctx.event, 'emit')
    doc.selection.selectAll(['text1', 'card'])
    const dragObject = dragNodes(innerDoc, 'text1', 'card')

    designer.dragon.emitter.emit('dragstart', { dragObject })
    designer.dragon.emitter.emit('dragend', { dragObject })
    expect(emit).toHaveBeenCalledWith('outlinePane.dragend', {
      selected: 'Text&Card',
      time: expect.stringMatching(/^\d+\.\d{2}$/),
    })
  })
})

describe('TreeMaster subscriptions', () => {
  it('subscribes once to each event source', () => {
    const { ctx, listeners } = setup()
    const before = listeners()
    new TreeMaster(ctx, {})
    const after = listeners()
    expect(after.dragstart - before.dragstart).toBe(1)
    expect(after.dragend - before.dragend).toBe(1)
    expect(after.activeTracker - before.activeTracker).toBe(1)
    expect(after.documentRemove - before.documentRemove).toBe(1)
  })

  it('releases every subscription when purged', () => {
    const { ctx, project, listeners } = setup()
    project.openDocument(pageSchema())
    const before = listeners()
    const master = new TreeMaster(ctx, {})
    master.currentTree

    master.purge()
    expect(listeners()).toEqual(before)
  })

  it('releases the subscriptions of a tree when its document is removed', () => {
    const { ctx, project, listeners } = setup()
    const master = new TreeMaster(ctx, {})
    const before = listeners()
    const doc = project.openDocument(pageSchema())!
    master.currentTree

    project.removeDocument(doc)
    expect(listeners()).toEqual(before)
  })
})
