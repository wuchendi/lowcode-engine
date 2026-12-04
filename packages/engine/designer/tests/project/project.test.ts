import cloneDeep from 'lodash/cloneDeep'
import set from 'lodash/set'
import '../fixtures/window'
import { Editor } from '@cdlab996/lowcode-editor-core'
import { Designer } from '../../src/designer/designer'
import { Project } from '../../src/project/project'
import formSchema from '../fixtures/schema/form'
import { getIdsFromSchema, getNodeFromSchemaById } from '../utils'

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
      }
    }),
  }
})

let designer = null
beforeAll(() => {
  designer = new Designer({})
  designer.editor = new Editor()
})

describe('node model built from schema', () => {
  describe('block ❌ | component ❌ | slot ❌', () => {
    beforeEach(() => {
      mockCreateSettingEntry.mockClear()
    })

    it('node model initialization and export, schema passed to the constructor', () => {
      const project = new Project(designer, {
        componentsTree: [formSchema],
      })
      project.open()
      expect(project).toBeTruthy()
      const { currentDocument } = project
      const { nodesMap } = currentDocument
      const ids = getIdsFromSchema(formSchema)
      const expectedNodeCnt = ids.length
      expect(nodesMap.size).toBe(expectedNodeCnt)
      ids.forEach((id) => {
        expect(nodesMap.get(id).componentName).toBe(
          getNodeFromSchemaById(formSchema, id).componentName,
        )
      })

      const exportSchema = currentDocument?.export(1)
      expect(getIdsFromSchema(exportSchema).length).toBe(expectedNodeCnt)
      nodesMap.forEach((node) => {
        // Trigger the getter
        node.settingEntry
      })
      expect(mockCreateSettingEntry).toBeCalledTimes(expectedNodeCnt)
    })

    it('onSimulatorReady works', () => {
      const project = new Project(designer, {
        componentsTree: [formSchema],
      })
      project.open()
      expect(project).toBeTruthy()
      const mockCallback = vi.fn()
      const removeListener = project.onSimulatorReady(mockCallback)
      project.mountSimulator(undefined)
      expect(mockCallback).toBeCalled()
      removeListener()
    })

    it('open doc when doc is blank', () => {
      const project = new Project(designer)
      project.open()
      expect(project).toBeTruthy()
      const blankDoc = project.documents[0]
      expect(blankDoc).toBeTruthy()
      // Trigger a save
      blankDoc.history.savePoint()
      expect(blankDoc.isModified()).toBeFalsy()
      expect(blankDoc.isBlank()).toBeTruthy()

      // Opening the doc again reuses the previous one
      const openedDoc = project.open()
      expect(openedDoc).toBe(blankDoc)
    })

    it('load schema with autoOpen === true', () => {
      const project = new Project(designer)
      expect(project).toBeTruthy()
      // trigger autoOpen case
      project.load(
        {
          componentsTree: [formSchema],
        },
        true,
      )
      const { currentDocument } = project
      const { nodesMap } = currentDocument
      const ids = getIdsFromSchema(formSchema)
      const expectedNodeCnt = ids.length
      expect(nodesMap.size).toBe(expectedNodeCnt)
      ids.forEach((id) => {
        expect(nodesMap.get(id).componentName).toBe(
          getNodeFromSchemaById(formSchema, id).componentName,
        )
      })

      const exportSchema = currentDocument?.export(1)
      expect(getIdsFromSchema(exportSchema).length).toBe(expectedNodeCnt)
      nodesMap.forEach((node) => {
        // Trigger the getter
        node.settingEntry
      })
      expect(mockCreateSettingEntry).toBeCalledTimes(expectedNodeCnt)
    })
    it('load schema with autoOpen === true, and config contains layout.props.tabBar.item', () => {
      const project = new Project(designer)
      expect(project).toBeTruthy()
      // trigger autoOpen case
      project.load(
        {
          componentsTree: [
            {
              ...formSchema,
              fileName: 'demoFile1',
            },
            {
              ...formSchema,
              fileName: 'demoFile2',
            },
          ],
          config: {
            layout: {
              props: {
                tabBar: {
                  items: [
                    {
                      path: '/demoFile2',
                    },
                  ],
                },
              },
            },
          },
        },
        true,
      )
      const { currentDocument } = project
      expect(currentDocument.fileName).toBe('demoFile2')
    })

    it('load schema with autoOpen === true', () => {
      const project = new Project(designer)
      expect(project).toBeTruthy()
      // trigger autoOpen case
      project.load(
        {
          componentsTree: [
            {
              ...formSchema,
              fileName: 'demoFile1',
            },
            {
              ...formSchema,
              fileName: 'demoFile2',
            },
          ],
        },
        'demoFile2',
      )
      const { currentDocument } = project
      expect(currentDocument.fileName).toBe('demoFile2')
    })

    it('setSchema works', () => {
      const project = new Project(designer)
      project.open()
      expect(project).toBeTruthy()
      project.setSchema({
        componentsTree: [
          {
            ...formSchema,
            fileName: 'demoFile1',
          },
        ],
      })
      const { currentDocument } = project
      expect(currentDocument.fileName).toBe('demoFile1')
    })

    it('node model initialization and export, schema passed to project.open', () => {
      const project = new Project(designer)
      project.open(formSchema)
      expect(project).toBeTruthy()
      const { currentDocument } = project
      const { nodesMap } = currentDocument
      const ids = getIdsFromSchema(formSchema)
      const expectedNodeCnt = ids.length
      expect(nodesMap.size).toBe(expectedNodeCnt)
      ids.forEach((id) => {
        expect(nodesMap.get(id).componentName).toBe(
          getNodeFromSchemaById(formSchema, id).componentName,
        )
      })

      const exportSchema = currentDocument?.export(1)
      expect(getIdsFromSchema(exportSchema).length).toBe(expectedNodeCnt)
      nodesMap.forEach((node) => {
        // Trigger the getter
        node.settingEntry
      })
      expect(mockCreateSettingEntry).toBeCalledTimes(expectedNodeCnt)
    })

    it('project unloads all documents - unload()', () => {
      const project = new Project(designer)
      project.open(formSchema)
      expect(project).toBeTruthy()
      const { currentDocument, documents } = project

      expect(documents).toHaveLength(1)
      expect(currentDocument).toBe(documents[0])

      project.unload()

      expect(documents).toHaveLength(0)
    })

    it('project removes a given document - removeDocument()', () => {
      const project = new Project(designer)
      project.open(formSchema)
      expect(project).toBeTruthy()
      const { currentDocument, documents } = project

      expect(documents).toHaveLength(1)
      expect(currentDocument).toBe(documents[0])

      project.removeDocument(currentDocument)

      expect(documents).toHaveLength(0)
    })

    it('document.remove() purges the document', () => {
      const project = new Project(designer)
      project.open(formSchema)
      const doc = project.currentDocument
      const { id, history } = doc
      const destroyHistory = vi.spyOn(history, 'destroy')
      const onNodeCreate = vi.fn()
      doc.onNodeCreate(onNodeCreate)

      doc.remove()

      expect(project.documents).not.toContain(doc)
      expect(project.documentsMap.has(id)).toBe(false)
      expect(destroyHistory).toHaveBeenCalledTimes(1)
      doc.emitter.emit('nodecreate', {})
      expect(onNodeCreate).not.toHaveBeenCalled()
    })

    it('get unknown document', () => {
      const project = new Project(designer)
      project.open(formSchema)
      expect(project).toBeTruthy()
      expect(project.getDocument('unknownId')).toBeNull()
    })

    it('get set i18n works', () => {
      const project = new Project(designer)
      project.open(formSchema)
      expect(project).toBeTruthy()

      project.i18n = formSchema.i18n
      expect(project.i18n).toStrictEqual(formSchema.i18n)
      project.i18n = null
      expect(project.i18n).toStrictEqual({})

      project.set('i18n', formSchema.i18n)
      expect(project.get('i18n')).toStrictEqual(formSchema.i18n)
      project.set('i18n', null)
      expect(project.get('i18n')).toStrictEqual({})
    })
  })

  describe('block ❌ | component ❌ | slot ✅', () => {
    it('node model initialization and export, schema passed to the constructor', () => {
      const formSchemaWithSlot = set(
        cloneDeep(formSchema),
        'children[0].children[0].props.title.type',
        'JSSlot',
      )
      const project = new Project(designer, {
        componentsTree: [formSchemaWithSlot],
      })
      project.open()
      expect(project).toBeTruthy()
      const { currentDocument } = project
      const { nodesMap } = currentDocument!
      const ids = getIdsFromSchema(formSchema)
      // Each slot currently adds (1 + children.length) nodes
      const expectedNodeCnt = ids.length + 2
      expect(nodesMap.size).toBe(expectedNodeCnt)
      // PageHeader
      expect(nodesMap.get('node_k1ow3cbd').slots).toHaveLength(1)
    })
  })
})
