import { IPublicEnumTransformStage } from '@cdlab996/lowcode-types'
import type { Designer } from '../../src/designer/designer'
import type { DocumentModel } from '../../src/document/document-model'
import type { INode } from '../../src/document/node/node'
import type { Project } from '../../src/project/project'
import {
  createDesigner,
  createPageSchema,
  settleHistory,
} from './fixtures/setup'

function deepFreeze(value: any) {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) {
    Object.freeze(value)
    Object.values(value).forEach(deepFreeze)
  }
  return value
}

describe('contract: incremental history', () => {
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

  function node(id: string) {
    return doc.getNode(id)!
  }

  function instances() {
    return new Map([...doc.nodes].map((n) => [n.id, n] as [string, INode]))
  }

  function records(): unknown[] {
    return (doc.history as any).records
  }

  async function record(change: () => void) {
    change()
    await settleHistory()
    return doc.export(IPublicEnumTransformStage.Serilize)
  }

  function expectSnapshots() {
    for (const n of doc.nodes) {
      expect(n.snapshot).toEqual(n.export(IPublicEnumTransformStage.Serilize))
    }
  }

  /**
   * Undoes and redoes the change; nodes that exist before and after it keep
   * their instances, except the ones it recreates.
   */
  async function expectIncremental(
    change: () => void,
    recreated: string[] = [],
  ) {
    doc.selection.select('right')
    const before = doc.export(IPublicEnumTransformStage.Serilize)
    const kept = instances()
    const after = await record(change)
    expect(after).not.toEqual(before)
    const keptAfter = instances()

    doc.history.back()
    expect(doc.export(IPublicEnumTransformStage.Serilize)).toEqual(before)
    for (const [id, n] of kept) {
      if (!recreated.includes(id)) expect(doc.getNode(id)).toBe(n)
    }
    expect(doc.selection.selected).toEqual(['right'])
    expectSnapshots()

    doc.history.forward()
    expect(doc.export(IPublicEnumTransformStage.Serilize)).toEqual(after)
    for (const [id, n] of keptAfter) {
      if (!recreated.includes(id)) expect(doc.getNode(id)).toBe(n)
    }
    expect(doc.selection.selected).toEqual(['right'])
    expectSnapshots()
  }

  describe('snapshots', () => {
    it('equal the serialized schema of every node', () => {
      expectSnapshots()
    })

    it('follow edits of props, extras, slots and children', () => {
      node('text').setPropValue('content', 'changed')
      node('text').setExtraProp('condition', false)
      node('left').setPropValue('style', { color: 'red' })
      node('right').setPropValue('footer', {
        type: 'JSSlot',
        value: [
          { componentName: 'Text', id: 'slotText', props: { content: 'slot' } },
        ],
      })
      doc.insertNode(node('right'), { componentName: 'Text', id: 'added' })
      doc.removeNode('dialogText')
      expectSnapshots()

      node('slotText').setPropValue('content', 'slot changed')
      expectSnapshots()
    })

    it('change only for the edited node and its ancestors', () => {
      const before = new Map([...doc.nodes].map((n) => [n.id, n.snapshot]))
      node('text').setPropValue('content', 'changed')
      const changed = [...doc.nodes]
        .filter((n) => n.snapshot !== before.get(n.id))
        .map((n) => n.id)
        .sort()
      expect(changed).toEqual(['left', 'page', 'text'])
    })
  })

  describe('undo and redo keep the instances', () => {
    it('of a prop edit', async () => {
      await expectIncremental(() => node('text').setPropValue('content', 'bye'))
    })

    it('of a root prop edit', async () => {
      await expectIncremental(() => node('page').setPropValue('title', 'Other'))
    })

    it.each([
      ['condition', false],
      ['loop', [1, 2]],
      ['hidden', true],
      ['title', 'Greeting'],
    ])('of the extra %s', async (key, value) => {
      await expectIncremental(() =>
        node('text').setExtraProp(key, value as any),
      )
    })

    it('of an insert', async () => {
      await expectIncremental(
        () =>
          doc.insertNode(node('right'), { componentName: 'Text', id: 'added' }),
        ['added'],
      )
    })

    it('of a removal', async () => {
      await expectIncremental(() => doc.removeNode('left'), ['left', 'text'])
    })

    it('of a move within a parent', async () => {
      await expectIncremental(() =>
        node('page').children!.insert(node('right'), 0),
      )
    })

    it('of a move across parents', async () => {
      await expectIncremental(() =>
        node('right').children!.insert(node('text'), 0),
      )
    })

    it('of a slot change', async () => {
      node('right').setPropValue('footer', {
        type: 'JSSlot',
        value: [
          { componentName: 'Text', id: 'slotText', props: { content: 'slot' } },
        ],
      })
      await settleHistory()
      const slot = node('slotText').parent!

      await expectIncremental(
        () => doc.insertNode(slot, { componentName: 'Text', id: 'slotAdded' }),
        ['slotAdded'],
      )
      expect(node('slotText').parent).toBe(slot)
    })

    it('of the drill-down target', async () => {
      doc.drillDown(node('left'))
      const left = node('left')
      await record(() => node('text').setPropValue('content', 'bye'))
      doc.history.back()
      expect(doc.focusNode).toBe(left)
    })
  })

  it('restores a wrap and an unwrap', async () => {
    const before = doc.export(IPublicEnumTransformStage.Serilize)
    doc.selection.select('text')
    const after = await record(() => doc.wrapWith({ componentName: 'Div' }))
    expect(node('text').parent?.parent?.id).toBe('left')

    doc.history.back()
    expect(doc.export(IPublicEnumTransformStage.Serilize)).toEqual(before)
    doc.history.forward()
    expect(doc.export(IPublicEnumTransformStage.Serilize)).toEqual(after)
    expectSnapshots()
  })

  it('never mutates a recorded snapshot', async () => {
    deepFreeze(doc.history.getState() >= 0 && node('page').snapshot)
    await record(() => node('text').setPropValue('content', 'bye'))
    deepFreeze(node('page').snapshot)
    await record(() => doc.removeNode('left'))
    deepFreeze(node('page').snapshot)

    doc.history.back()
    doc.history.back()
    doc.history.forward()
    doc.history.forward()
    expect(doc.getNode('left')).toBeNull()
  })

  it('adds no record for a value set to an equal one', async () => {
    await record(() => node('text').setPropValue('style', { color: 'red' }))
    const length = records().length

    await record(() => node('text').setPropValue('style', { color: 'red' }))
    await record(() => node('text').setPropValue('content', 'hello'))
    expect(records()).toHaveLength(length)
  })

  it('keeps the latest 100 records', async () => {
    doc.history.savePoint()
    for (let i = 0; i < 105; i++) {
      await record(() => node('text').setPropValue('content', `v${i}`))
    }
    expect(records()).toHaveLength(100)

    doc.history.go(0)
    expect(node('text').getPropValue('content')).toBe('v5')
    // The save point fell off: the document stays modified
    expect(doc.isModified()).toBe(true)
  })
})
