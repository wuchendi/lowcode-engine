import type { Editor } from '@cdlab996/lowcode-engine-core'
import { IPublicEnumTransformStage } from '@cdlab996/lowcode-types'
import type { Designer } from '../../src/designer/designer'
import type { Project } from '../../src/project/project'
import {
  createDesigner,
  createPageSchema,
  settleHistory,
} from './fixtures/setup'

describe('contract: document lifecycle', () => {
  let editor: Editor
  let designer: Designer
  let project: Project

  beforeEach(() => {
    vi.useFakeTimers()
    ;({ editor, designer, project } = createDesigner())
  })

  afterEach(() => {
    project.unload()
    designer.purge()
    vi.useRealTimers()
  })

  describe('create and open', () => {
    it('createDocument lists the document without changing the current one', () => {
      const home = project.open(createPageSchema('home'))!
      const about = project.createDocument(createPageSchema('about'))

      expect(project.documents).toEqual([home, about])
      expect(project.getDocument(about.id)).toBe(about)
      expect(project.getDocumentByFileName('about')).toBe(about)
      expect(about.opened).toBe(false)
      expect(about.getNode('text')?.getPropValue('content')).toBe('hello')
    })

    it('keeps the computed values and watchers of a root', () => {
      const computed = {
        double: { type: 'JSFunction', value: 'function () { return 2 }' },
      }
      const watch = [
        {
          source: { type: 'JSFunction', value: 'function () { return 1 }' },
          handler: { type: 'JSFunction', value: 'function () {}' },
          immediate: true,
        },
      ]
      const doc = project.open({
        ...createPageSchema(),
        computed,
        watch,
      } as any)!
      const exported = doc.export(IPublicEnumTransformStage.Save) as any
      expect(exported.computed).toEqual(computed)
      expect(exported.watch).toEqual(watch)
    })

    it('open makes the document current and emits its events', () => {
      const onChange = vi.fn()
      const onOpen = vi.fn()
      project.onCurrentDocumentChange(onChange)
      editor.eventBus.on('designer.document-open', onOpen)

      const home = project.open(createPageSchema('home'))!

      expect(project.documents).toEqual([home])
      expect(project.currentDocument).toBe(home)
      expect(designer.currentDocument).toBe(home)
      expect(home.opened).toBe(true)
      expect(onOpen).toHaveBeenCalledTimes(1)
      expect(onOpen).toHaveBeenCalledWith(home)
      expect(onChange).toHaveBeenCalledTimes(1)
      expect(onChange).toHaveBeenCalledWith(home)
    })

    it('opening another document suspends the previous one', () => {
      const onChange = vi.fn()
      project.onCurrentDocumentChange(onChange)
      const home = project.open(createPageSchema('home'))!
      const about = project.open(createPageSchema('about'))!

      expect(project.currentDocument).toBe(about)
      expect(home.active).toBe(false)
      expect(about.active).toBe(true)
      expect(onChange).toHaveBeenLastCalledWith(about)

      // re-opening by file name switches back without creating a document
      expect(project.open('home')).toBe(home)
      expect(project.currentDocument).toBe(home)
      expect(about.active).toBe(false)
      expect(project.documents).toHaveLength(2)
      expect(onChange).toHaveBeenLastCalledWith(home)
    })

    it('a document opened once is not reported as opened again', () => {
      const onOpen = vi.fn()
      editor.eventBus.on('designer.document-open', onOpen)
      const home = project.open(createPageSchema('home'))!
      project.open(createPageSchema('about'))
      project.open(home)

      expect(onOpen).toHaveBeenCalledTimes(2)
      expect(project.currentDocument).toBe(home)
    })
  })

  describe('remove', () => {
    it('document.remove() unlinks the document, purges it and emits the removal', () => {
      const onRemove = vi.fn()
      editor.eventBus.on('designer.document.remove', onRemove)
      const home = project.open(createPageSchema('home'))!
      const about = project.open(createPageSchema('about'))!
      const { id } = about

      about.remove()

      expect(project.documents).toEqual([home])
      expect(project.getDocument(id)).toBeNull()
      expect(project.getDocumentByFileName('about')).toBeNull()
      expect(project.currentDocument).not.toBe(about)
      expect(onRemove).toHaveBeenCalledWith({ id })
      expect(about.rootNode).toBeNull()
      expect(about.getNode('text')).toBeNull()
      expect(about.getNodeCount()).toBe(0)
      expect(project.getSchema().componentsTree).toHaveLength(1)
    })

    it('removing the current document lets another document become current', () => {
      const onChange = vi.fn()
      const home = project.open(createPageSchema('home'))!
      const about = project.open(createPageSchema('about'))!
      project.onCurrentDocumentChange(onChange)

      about.remove()
      expect(project.currentDocument).not.toBe(about)

      project.open(home)
      expect(project.currentDocument).toBe(home)
      expect(onChange).toHaveBeenCalledWith(home)
    })

    it('project.removeDocument unlinks the document from the project', () => {
      const home = project.open(createPageSchema('home'))!
      const about = project.createDocument(createPageSchema('about'))

      project.removeDocument(about)

      expect(project.documents).toEqual([home])
      expect(project.getDocument(about.id)).toBeNull()
      // removing an unknown document is a no-op
      project.removeDocument(about)
      expect(project.documents).toEqual([home])
    })

    it('releases the document listeners on removal', () => {
      const doc = project.open(createPageSchema('home'))!
      const onState = vi.fn()
      const onCreate = vi.fn()
      const onDestroy = vi.fn()
      doc.history.onChangeState(onState)
      doc.onNodeCreate(onCreate)
      doc.onNodeDestroy(onDestroy)
      const history = doc.history

      doc.remove()
      onDestroy.mockClear()

      doc.createNode({ componentName: 'Text' })
      history.savePoint()

      expect(onCreate).not.toHaveBeenCalled()
      expect(onDestroy).not.toHaveBeenCalled()
      expect(onState).not.toHaveBeenCalled()
    })

    it('unload removes every document', () => {
      project.open(createPageSchema('home'))
      project.open(createPageSchema('about'))

      project.unload()

      expect(project.documents).toHaveLength(0)
      expect(project.currentDocument).toBeUndefined()
    })

    it('re-opening the schema of a removed document creates an equal document', () => {
      const first = project.open(createPageSchema('home'))!
      first.getNode('text')!.setPropValue('content', 'edited')
      const schema = first.export()!
      const firstId = first.id

      first.remove()
      const reopened = project.open(schema)!

      expect(reopened).not.toBe(first)
      expect(reopened.id).not.toBe(firstId)
      expect(project.documents).toEqual([reopened])
      expect(project.currentDocument).toBe(reopened)
      expect(reopened.export()).toEqual(schema)
      expect(reopened.getNode('text')?.isPurged).toBe(false)
      expect(reopened.getNode('text')?.getPropValue('content')).toBe('edited')
    })
  })

  describe('purge', () => {
    it('document.purge() purges every node and empties the node map', () => {
      const doc = project.open(createPageSchema('home'))!
      const nodes = [...doc.nodesMap.values()]
      expect(nodes.length).toBeGreaterThan(0)

      doc.purge()

      expect(nodes.every((node) => node.isPurged)).toBe(true)
      expect(doc.rootNode).toBeNull()
      expect(doc.getNodeCount()).toBe(0)
      for (const node of nodes) {
        expect(doc.getNode(node.id)).toBeNull()
        expect(doc.hasNode(node.id)).toBe(false)
      }
    })

    it('removing a node purges it and its descendants', () => {
      const doc = project.open(createPageSchema('home'))!
      const left = doc.getNode('left')!
      const text = doc.getNode('text')!
      const onDestroy = vi.fn()
      doc.onNodeDestroy(onDestroy)

      doc.removeNode('left')

      expect(left.isPurged).toBe(true)
      expect(text.isPurged).toBe(true)
      expect(doc.getNode('left')).toBeNull()
      expect(doc.getNode('text')).toBeNull()
      expect(doc.hasNode('text')).toBe(false)
      expect(doc.rootNode!.children!.has(left)).toBe(false)
      expect(onDestroy.mock.calls.map(([node]) => node.id).sort()).toEqual([
        'left',
        'text',
      ])
    })

    it('selection drops purged nodes', () => {
      const doc = project.open(createPageSchema('home'))!
      const onSelection = vi.fn()
      doc.selection.selectAll(['text', 'right'])
      doc.selection.onSelectionChange(onSelection)

      doc.removeNode('left')

      expect(doc.selection.selected).toEqual(['right'])
      expect(doc.selection.has('text')).toBe(false)
      expect(doc.selection.getNodes().map((node) => node.id)).toEqual(['right'])
      expect(onSelection).toHaveBeenCalled()
    })

    it('detecting does not keep a purged node', () => {
      const doc = project.open(createPageSchema('home'))!
      const text = doc.getNode('text')!
      text.hover(true)
      expect(designer.detecting.current).toBe(text)

      doc.removeNode('left')

      expect(designer.detecting.current?.isPurged ?? false).toBe(false)
    })

    it('history restores fresh nodes instead of purged ones', async () => {
      const doc = project.open(createPageSchema('home'))!
      await settleHistory()
      const before = doc.export()
      const text = doc.getNode('text')!

      doc.removeNode('left')
      await settleHistory()
      doc.history.back()

      const restored = doc.getNode('text')!
      expect(restored).not.toBe(text)
      expect(restored.isPurged).toBe(false)
      expect(text.isPurged).toBe(true)
      expect(doc.export()).toEqual(before)
    })

    it('purged nodes no longer deliver document events', () => {
      const doc = project.open(createPageSchema('home'))!
      const onDestroy = vi.fn()
      doc.onNodeDestroy(onDestroy)
      const left = doc.getNode('left')!
      doc.removeNode(left)
      onDestroy.mockClear()

      // removing an already removed node is a no-op
      doc.removeNode(left)
      doc.internalRemoveAndPurgeNode(left)

      expect(onDestroy).not.toHaveBeenCalled()
    })
  })
})
