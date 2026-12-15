import type { Designer } from '../../src/designer/designer'
import type { DocumentModel } from '../../src/document/document-model'
import type { Project } from '../../src/project/project'
import {
  createDesigner,
  createPageSchema,
  settleHistory,
} from './fixtures/setup'

describe('contract: modal nodes', () => {
  let designer: Designer
  let project: Project
  let doc: DocumentModel

  beforeEach(async () => {
    vi.useFakeTimers()
    ;({ designer, project } = createDesigner())
    doc = project.open(createPageSchema())!
    await settleHistory()
  })

  afterEach(() => {
    project.unload()
    designer.dispose()
    vi.useRealTimers()
  })

  const modalIds = () =>
    doc.modalNodesManager.getModalNodes().map((node) => node.id)

  async function insertDialog(id: string) {
    doc.insertNode(doc.rootNode!, { componentName: 'Dialog', id })
    await settleHistory()
  }

  it('tracks the modal nodes of the schema, hidden by default', async () => {
    expect(doc.getNode('dialog')?.componentMeta.isModal).toBe(true)
    expect(modalIds()).toEqual(['dialog'])
    expect(doc.getNode('dialog')?.getVisible()).toBe(false)
    expect(doc.modalNodesManager.getVisibleModalNode()).toBeNull()
  })

  it('shows one modal node at a time', async () => {
    await insertDialog('second')
    const mgr = doc.modalNodesManager
    const first = doc.getNode('dialog')!
    const second = doc.getNode('second')!
    const onVisible = vi.fn()
    mgr.onVisibleChange(onVisible)

    mgr.setVisible(first)
    expect(mgr.getVisibleModalNode()).toBe(first)

    mgr.setVisible(second)
    expect(first.getVisible()).toBe(false)
    expect(second.getVisible()).toBe(true)
    expect(mgr.getVisibleModalNode()).toBe(second)

    mgr.setInvisible(second)
    expect(mgr.getVisibleModalNode()).toBeNull()
    expect(onVisible).toHaveBeenCalled()
  })

  it('tracks an inserted modal node and hides the others', async () => {
    const onNodesChange = vi.fn()
    doc.modalNodesManager.onModalNodesChange(onNodesChange)
    doc.modalNodesManager.setVisible(doc.getNode('dialog')!)

    await insertDialog('second')

    expect(modalIds()).toEqual(['dialog', 'second'])
    expect(doc.getNode('dialog')?.getVisible()).toBe(false)
    expect(onNodesChange).toHaveBeenCalledTimes(1)
  })

  it('stops tracking a removed modal node', async () => {
    const onNodesChange = vi.fn()
    doc.modalNodesManager.onModalNodesChange(onNodesChange)
    doc.modalNodesManager.setVisible(doc.getNode('dialog')!)

    doc.removeNode('dialog')

    expect(modalIds()).toEqual([])
    expect(doc.modalNodesManager.getVisibleModalNode()).toBeNull()
    expect(onNodesChange).toHaveBeenCalledTimes(1)
  })

  it('keeps the list consistent over undo / redo of an insertion', async () => {
    await insertDialog('second')
    expect(modalIds()).toEqual(['dialog', 'second'])

    doc.history.back()
    expect(doc.getNode('second')).toBeNull()
    expect(modalIds()).toEqual(['dialog'])
    expect(doc.modalNodesManager.getVisibleModalNode()).toBeNull()

    doc.history.forward()
    expect(modalIds()).toEqual(['dialog', 'second'])
    expect(modalIds().every((id) => doc.getNode(id)?.isPurged === false)).toBe(
      true,
    )
    // redo restores the recorded visibility: the inserted modal was shown
    expect(doc.modalNodesManager.getVisibleModalNode()).toBe(
      doc.getNode('second'),
    )
  })

  it('keeps the list consistent over undo / redo of a removal', async () => {
    doc.removeNode('dialog')
    await settleHistory()
    expect(modalIds()).toEqual([])

    doc.history.back()
    expect(modalIds()).toEqual(['dialog'])
    expect(doc.modalNodesManager.getModalNodes()[0]).toBe(doc.getNode('dialog'))
    expect(doc.getNode('dialog')?.getVisible()).toBe(false)

    doc.history.forward()
    expect(modalIds()).toEqual([])
    expect(doc.getNode('dialog')).toBeNull()
  })

  it('tracks modal nodes inserted after an undo', async () => {
    await insertDialog('second')
    doc.history.back()

    await insertDialog('third')

    expect(modalIds()).toEqual(['dialog', 'third'])
    doc.removeNode('third')
    expect(modalIds()).toEqual(['dialog'])
  })

  it('records showing a modal node as an undoable change', async () => {
    const before = doc.export()
    doc.modalNodesManager.setVisible(doc.getNode('dialog')!)
    await settleHistory()
    const shown = doc.export()
    expect(doc.getNode('dialog')?.getVisible()).toBe(true)

    doc.history.back()
    expect(doc.export()).toEqual(before)
    expect(doc.getNode('dialog')?.getVisible()).toBe(false)
    expect(doc.modalNodesManager.getVisibleModalNode()).toBeNull()

    doc.history.forward()
    expect(doc.export()).toEqual(shown)
    expect(doc.modalNodesManager.getVisibleModalNode()).toBe(
      doc.getNode('dialog'),
    )
  })

  it('keeps one manager across a history restore without leaking subscriptions', async () => {
    const mgr = doc.modalNodesManager
    const onNodesChange = vi.fn()
    const onVisible = vi.fn()
    mgr.onModalNodesChange(onNodesChange)
    mgr.onVisibleChange(onVisible)
    const oldDialog = doc.getNode('dialog')!
    // Undoing the removal creates the dialog again
    doc.removeNode('dialog')
    await settleHistory()

    doc.history.back()
    expect(doc.modalNodesManager).toBe(mgr)
    const dialog = doc.getNode('dialog')!
    expect(dialog).not.toBe(oldDialog)
    expect(mgr.getModalNodes()).toEqual([dialog])

    onNodesChange.mockClear()
    onVisible.mockClear()
    oldDialog.setVisible(true)
    expect(onVisible).not.toHaveBeenCalled()

    dialog.setVisible(true)
    expect(onVisible).toHaveBeenCalledTimes(1)

    await insertDialog('second')
    expect(onNodesChange).toHaveBeenCalledTimes(1)
    expect(modalIds()).toEqual(['dialog', 'second'])
  })

  it('hides modal nodes on the first load even when the schema shows them', async () => {
    const schema = createPageSchema('shown')
    const visit = (node: any) => {
      if (node.componentName === 'Dialog') node.hidden = false
      node.children?.forEach(visit)
    }
    visit(schema)

    const shown = project.open(schema)!

    expect(shown.getNode('dialog')?.getVisible()).toBe(false)
    expect(shown.modalNodesManager.getVisibleModalNode()).toBeNull()
  })
})
