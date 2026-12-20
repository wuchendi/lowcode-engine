import cloneDeep from 'lodash/cloneDeep'
import set from 'lodash/set'
import '../../fixtures/window'
import { Designer } from '../../../src/designer/designer'
import type { INode, Node } from '../../../src/document/node/node'
import type { IProject } from '../../../src/project/project'
import { Project } from '../../../src/project/project'
import formSchema from '../../fixtures/schema/form'
import { getIdsFromSchema, getNodeFromSchemaById } from '../../utils'

const mockCreateSettingEntry = vi.fn()
vi.mock('../../../src/designer/designer', () => {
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

describe('node model built from schema', () => {
  describe('block ❌ | component ❌ | slot ❌', () => {
    let project: IProject
    beforeEach(() => {
      project = new Project(designer, {
        componentsTree: [formSchema],
      })
      project.open()
    })
    afterEach(() => {
      project.unload()
    })
    it('node model initialization and export', () => {
      expect(project).toBeTruthy()
      const { currentDocument } = project
      const nodesMap = currentDocument?.nodesMap
      const ids = getIdsFromSchema(formSchema)
      const expectedNodeCnt = ids.length
      expect(nodesMap?.size).toBe(expectedNodeCnt)
      ids.forEach((id) => {
        expect(nodesMap?.get(id)?.componentName).toBe(
          getNodeFromSchemaById(formSchema, id).componentName,
        )
      })

      const pageNode = currentDocument?.getNode('page')
      expect(pageNode?.componentName).toBe('Page')
      expect(pageNode?.getIcon()).toBeUndefined()

      const exportSchema = currentDocument?.export(1)
      expect(getIdsFromSchema(exportSchema).length).toBe(expectedNodeCnt)
      nodesMap.forEach((node) => {
        // Trigger the getter
        node.settingEntry
      })
      expect(mockCreateSettingEntry).toBeCalledTimes(expectedNodeCnt)
    })

    it('node model initialization, node depth', () => {
      expect(project).toBeTruthy()
      const { currentDocument } = project
      const getNode = currentDocument?.getNode.bind(currentDocument)

      const pageNode = getNode?.('page')
      const rootHeaderNode = getNode?.('node_k1ow3cba')
      const rootContentNode = getNode?.('node_k1ow3cbb')
      const rootFooterNode = getNode?.('node_k1ow3cbc')
      const formNode = getNode?.('form')
      const cardNode = getNode?.('node_k1ow3cbj')
      const cardContentNode = getNode?.('node_k1ow3cbk')
      const columnsLayoutNode = getNode?.('node_k1ow3cbw')
      const columnNode = getNode?.('node_k1ow3cbx')
      const textFieldNode = getNode?.('node_k1ow3cbz')

      expect(pageNode?.zLevel).toBe(0)
      expect(rootHeaderNode?.zLevel).toBe(1)
      expect(rootContentNode?.zLevel).toBe(1)
      expect(rootFooterNode?.zLevel).toBe(1)
      expect(formNode?.zLevel).toBe(2)
      expect(cardNode?.zLevel).toBe(3)
      expect(cardContentNode?.zLevel).toBe(4)
      expect(columnsLayoutNode?.zLevel).toBe(5)
      expect(columnNode?.zLevel).toBe(6)
      expect(textFieldNode?.zLevel).toBe(7)

      expect(textFieldNode?.getZLevelTop(7)).toEqual(textFieldNode)
      expect(textFieldNode?.getZLevelTop(6)).toEqual(columnNode)
      expect(textFieldNode?.getZLevelTop(5)).toEqual(columnsLayoutNode)
      expect(textFieldNode?.getZLevelTop(4)).toEqual(cardContentNode)
      expect(textFieldNode?.getZLevelTop(3)).toEqual(cardNode)
      expect(textFieldNode?.getZLevelTop(2)).toEqual(formNode)
      expect(textFieldNode?.getZLevelTop(1)).toEqual(rootContentNode)
      expect(textFieldNode?.getZLevelTop(0)).toEqual(pageNode)

      // Error cases
      expect(textFieldNode?.getZLevelTop(8)).toBeNull()
      expect(textFieldNode?.getZLevelTop(-1)).toBeNull()
    })

    it('node model initialization, parent / child / sibling methods', () => {
      expect(project).toBeTruthy()
      const { currentDocument } = project
      const getNode = currentDocument.getNode.bind(currentDocument)

      const pageNode = getNode('page')
      const rootHeaderNode = getNode('node_k1ow3cba')
      const rootContentNode = getNode('node_k1ow3cbb')
      const rootFooterNode = getNode('node_k1ow3cbc')
      const formNode = getNode('form')
      const cardNode = getNode('node_k1ow3cbj')
      const cardContentNode = getNode('node_k1ow3cbk')
      const columnsLayoutNode = getNode('node_k1ow3cbw')
      const columnNode = getNode('node_k1ow3cbx')
      const textFieldNode = getNode('node_k1ow3cbz')

      expect(pageNode?.index).toBe(-1)
      expect(pageNode?.children?.toString()).toBe('[object Array]')
      expect(pageNode?.children?.get(1)).toBe(rootContentNode)
      expect(pageNode?.children?.get(1)).toBe(rootContentNode)
      expect(pageNode?.getNode()).toBe(pageNode)

      expect(rootFooterNode?.index).toBe(2)

      expect(textFieldNode?.parent).toBe(columnNode)
      expect(columnNode?.parent).toBe(columnsLayoutNode)
      expect(columnsLayoutNode?.parent).toBe(cardContentNode)
      expect(cardContentNode?.parent).toBe(cardNode)
      expect(cardNode?.parent).toBe(formNode)
      expect(formNode?.parent).toBe(rootContentNode)
      expect(rootContentNode?.parent).toBe(pageNode)
      expect(rootContentNode?.prevSibling).toBe(rootHeaderNode)
      expect(rootContentNode?.nextSibling).toBe(rootFooterNode)

      expect(pageNode?.isRoot()).toBe(true)
      expect(pageNode?.contains(textFieldNode)).toBe(true)
      expect(textFieldNode?.document.rootNode).toBe(pageNode)
      expect(columnNode?.document.rootNode).toBe(pageNode)
      expect(columnsLayoutNode?.document.rootNode).toBe(pageNode)
      expect(cardContentNode?.document.rootNode).toBe(pageNode)
      expect(cardNode?.document.rootNode).toBe(pageNode)
      expect(formNode?.document.rootNode).toBe(pageNode)
      expect(rootContentNode?.document.rootNode).toBe(pageNode)
    })

    it('node model initialization, node create / destroy events', () => {
      expect(project).toBeTruthy()
      const { currentDocument } = project
      const getNode = currentDocument?.getNode.bind(currentDocument)
      const createNode = currentDocument?.createNode.bind(currentDocument)

      const pageNode = getNode?.('page')
      const nodeCreateHandler = vi.fn()
      const offCreate = currentDocument?.onNodeCreate(nodeCreateHandler)

      const node = createNode?.({
        componentName: 'TextInput',
        props: {
          propA: 'haha',
        },
      })
      pageNode && node && currentDocument?.insertNode(pageNode, node)

      expect(nodeCreateHandler).toHaveBeenCalledTimes(1)
      expect(nodeCreateHandler.mock.calls[0][0]).toBe(node)
      expect(nodeCreateHandler.mock.calls[0][0].componentName).toBe('TextInput')
      expect(nodeCreateHandler.mock.calls[0][0].getPropValue('propA')).toBe(
        'haha',
      )

      const nodeDestroyHandler = vi.fn()
      const offDestroy = currentDocument?.onNodeDestroy(nodeDestroyHandler)
      node?.remove()
      expect(nodeDestroyHandler).toHaveBeenCalledTimes(1)
      expect(nodeDestroyHandler.mock.calls[0][0]).toBe(node)
      expect(nodeDestroyHandler.mock.calls[0][0].componentName).toBe(
        'TextInput',
      )
      expect(nodeDestroyHandler.mock.calls[0][0].getPropValue('propA')).toBe(
        'haha',
      )

      offCreate()
      offDestroy()
    })

    it('insertBefore / insertAfter place nodes relative to a reference node', () => {
      expect(project).toBeTruthy()
      const { currentDocument } = project
      const getNode = currentDocument.getNode.bind(currentDocument)

      const formNode = getNode('form')
      const [node1, node2, node3, node4] = ['a', 'b', 'c', 'd'].map((propA) =>
        currentDocument.createNode({
          componentName: 'TextInput',
          props: { propA },
        }),
      )
      expect(formNode?.children?.length).toBe(3)

      // without a reference node both methods append
      formNode?.insertBefore(node2)
      formNode?.insertBefore(node1, node2)
      formNode?.insertAfter(node3)
      formNode?.insertAfter(node4, node3)

      expect(formNode?.children?.length).toBe(7)
      expect(formNode?.children?.get(3)).toBe(node1)
      expect(formNode?.children?.get(4)).toBe(node2)
      expect(formNode?.children?.get(5)).toBe(node3)
      expect(formNode?.children?.get(6)).toBe(node4)
      ;[node1, node2, node3, node4].forEach((node) => {
        expect(node.parent).toBe(formNode)
      })
    })

    it('node model initialization, other node methods', () => {
      expect(project).toBeTruthy()
      const { currentDocument } = project
      const getNode = currentDocument.getNode.bind(currentDocument)

      const pageNode = getNode('page')
      expect(pageNode?.isPage()).toBe(true)
      expect(pageNode?.isComponent()).toBe(false)
      expect(pageNode?.isSlot()).toBe(false)
      expect(pageNode?.title).toBe("hey, i' a page!")
    })

    describe('add nodes (insertNode)', () => {
      let project: Project
      beforeEach(() => {
        project = new Project(designer, {
          componentsTree: [formSchema],
        })
        project.open()
      })
      it('scenario 1: insert a NodeSchema without index', () => {
        expect(project).toBeTruthy()
        const ids = getIdsFromSchema(formSchema)
        const { currentDocument } = project
        const { nodesMap } = currentDocument
        const formNode = nodesMap.get('form') as Node
        const formNode2 = currentDocument?.getNode('form')
        expect(formNode).toEqual(formNode2)
        currentDocument?.insertNode(formNode, {
          componentName: 'TextInput',
          id: 'nodeschema-id1',
          props: {
            propA: 'haha',
            propB: 3,
          },
        })
        expect(nodesMap.size).toBe(ids.length + 1)
        expect(formNode.children?.length).toBe(4)
        const insertedNode = formNode.children.get(formNode.children.length - 1)
        expect(insertedNode.componentName).toBe('TextInput')
        expect(insertedNode.propsData).toEqual({
          propA: 'haha',
          propB: 3,
        })
        // TODO: port the checkId commit
        // expect(nodesMap.get('nodeschema-id1').componentName).toBe('TextInput');
      })

      it('scenario 1: insert a NodeSchema at index 0', () => {
        expect(project).toBeTruthy()
        const ids = getIdsFromSchema(formSchema)
        const { currentDocument } = project
        const nodesMap = currentDocument?.nodesMap
        const formNode = nodesMap?.get('form')
        formNode &&
          currentDocument?.insertNode(
            formNode,
            {
              componentName: 'TextInput',
              id: 'nodeschema-id1',
              props: {
                propA: 'haha',
                propB: 3,
              },
            },
            0,
          )
        expect(nodesMap?.size).toBe(ids.length + 1)
        expect(formNode?.children?.length).toBe(4)
        const insertedNode = formNode?.children?.get(0)
        expect(insertedNode?.componentName).toBe('TextInput')
        expect(insertedNode?.propsData).toEqual({
          propA: 'haha',
          propB: 3,
        })
        // TODO: port the checkId commit
        // expect(nodesMap.get('nodeschema-id1').componentName).toBe('TextInput');
      })

      it('scenario 1: insert a NodeSchema at index 1', () => {
        expect(project).toBeTruthy()
        const ids = getIdsFromSchema(formSchema)
        const { currentDocument } = project
        const nodesMap = currentDocument?.nodesMap
        const formNode = nodesMap?.get('form')
        formNode &&
          currentDocument?.insertNode(
            formNode,
            {
              componentName: 'TextInput',
              id: 'nodeschema-id1',
              props: {
                propA: 'haha',
                propB: 3,
              },
            },
            1,
          )
        expect(nodesMap?.size).toBe(ids.length + 1)
        expect(formNode?.children?.length).toBe(4)
        const insertedNode = formNode?.children?.get(1)
        expect(insertedNode?.componentName).toBe('TextInput')
        expect(insertedNode?.propsData).toEqual({
          propA: 'haha',
          propB: 3,
        })
        // TODO: port the checkId commit
        // expect(nodesMap.get('nodeschema-id1').componentName).toBe('TextInput');
      })

      it('scenario 1: insert a NodeSchema with children', () => {
        expect(project).toBeTruthy()
        const ids = getIdsFromSchema(formSchema)
        const { currentDocument } = project
        const nodesMap = currentDocument?.nodesMap
        const formNode = nodesMap?.get('form') as INode
        currentDocument?.insertNode(formNode, {
          componentName: 'ParentNode',
          props: {
            propA: 'haha',
            propB: 3,
          },
          children: [
            {
              componentName: 'SubNode',
              props: {
                propA: 'haha',
                propB: 3,
              },
            },
            {
              componentName: 'SubNode2',
              props: {
                propA: 'haha',
                propB: 3,
              },
            },
          ],
        })
        expect(nodesMap?.size).toBe(ids.length + 3)
        expect(formNode.children?.length).toBe(4)
        expect(formNode.children?.get(3)?.componentName).toBe('ParentNode')
        expect(formNode.children?.get(3)?.children?.get(0)?.componentName).toBe(
          'SubNode',
        )
        expect(formNode.children?.get(3)?.children?.get(1)?.componentName).toBe(
          'SubNode2',
        )
      })

      it('scenario 1: insert a NodeSchema whose id already exists gets a new id', () => {
        expect(project).toBeTruthy()
        const ids = getIdsFromSchema(formSchema)
        const { currentDocument } = project
        const nodesMap = currentDocument?.nodesMap
        const formNode = nodesMap?.get('form')
        const existingNode = nodesMap?.get('node_k1ow3cbn')
        const inserted = currentDocument?.insertNode(formNode!, {
          componentName: 'TextInput',
          id: 'node_k1ow3cbn',
          props: {
            propA: 'haha',
            propB: 3,
          },
        })
        expect(inserted?.componentName).toBe('TextInput')
        expect(inserted?.id).toBeTruthy()
        expect(inserted?.id).not.toBe('node_k1ow3cbn')
        expect(nodesMap?.get(inserted!.id)).toBe(inserted)
        expect(nodesMap?.get('node_k1ow3cbn')).toBe(existingNode)
        expect(existingNode?.componentName).toBe('Button')
        expect(formNode?.children?.get(3)).toBe(inserted)
        expect(nodesMap?.size).toBe(ids.length + 1)
      })

      it('scenario 2: insert a Node instance', () => {
        expect(project).toBeTruthy()
        const ids = getIdsFromSchema(formSchema)
        const { currentDocument } = project
        const nodesMap = currentDocument?.nodesMap
        const formNode = nodesMap?.get('form')
        const inputNode = currentDocument?.createNode({
          componentName: 'TextInput',
          id: 'nodeschema-id2',
          props: {
            propA: 'haha',
            propB: 3,
          },
        })
        formNode && currentDocument?.insertNode(formNode, inputNode)
        expect(formNode?.children?.get(3)?.componentName).toBe('TextInput')
        expect(nodesMap?.size).toBe(ids.length + 1)
      })

      it('scenario 3: insert a JSExpression', () => {
        expect(project).toBeTruthy()
        const ids = getIdsFromSchema(formSchema)
        const { currentDocument } = project
        const nodesMap = currentDocument?.nodesMap
        const formNode = nodesMap?.get('form') as Node
        currentDocument?.insertNode(formNode, {
          type: 'JSExpression',
          value: 'just a expression',
        })
        expect(nodesMap?.size).toBe(ids.length + 1)
        expect(formNode.children?.get(3)?.componentName).toBe('Leaf')
        // expect(formNode.children?.get(3)?.children).toEqual({
        //   type: 'JSExpression',
        //   value: 'just a expression'
        // });
      })
      it('scenario 4: insert a string', () => {
        expect(project).toBeTruthy()
        const ids = getIdsFromSchema(formSchema)
        const { currentDocument } = project
        const nodesMap = currentDocument?.nodesMap
        const formNode = nodesMap?.get('form') as Node
        currentDocument?.insertNode(formNode, 'just a string')
        expect(nodesMap?.size).toBe(ids.length + 1)
        expect(formNode.children?.get(3)?.componentName).toBe('Leaf')
        // expect(formNode.children?.get(3)?.children).toBe('just a string');
      })
    })

    describe('add nodes (insertNodes)', () => {
      let project: Project
      beforeEach(() => {
        project = new Project(designer, {
          componentsTree: [formSchema],
        })
        project.open()
      })
      it('scenario 1: insert NodeSchemas at an index', () => {
        expect(project).toBeTruthy()
        const ids = getIdsFromSchema(formSchema)
        const { currentDocument } = project
        const nodesMap = currentDocument?.nodesMap
        const formNode = nodesMap?.get('form') as Node
        const formNode2 = currentDocument?.getNode('form')
        expect(formNode).toEqual(formNode2)
        currentDocument?.insertNodes(
          formNode,
          [
            {
              componentName: 'TextInput',
              props: {
                propA: 'haha2',
                propB: 3,
              },
            },
            {
              componentName: 'TextInput2',
              props: {
                propA: 'haha',
                propB: 3,
              },
            },
          ],
          1,
        )
        expect(nodesMap?.size).toBe(ids.length + 2)
        expect(formNode.children?.length).toBe(5)
        const insertedNode1 = formNode.children?.get(1)
        const insertedNode2 = formNode.children?.get(2)
        expect(insertedNode1?.componentName).toBe('TextInput')
        expect(insertedNode1?.propsData).toEqual({
          propA: 'haha2',
          propB: 3,
        })
        expect(insertedNode2?.componentName).toBe('TextInput2')
        expect(insertedNode2?.propsData).toEqual({
          propA: 'haha',
          propB: 3,
        })
      })

      it('scenario 2: insert Node instances at an index', () => {
        expect(project).toBeTruthy()
        const ids = getIdsFromSchema(formSchema)
        const { currentDocument } = project
        const nodesMap = currentDocument?.nodesMap
        const formNode = nodesMap?.get('form') as INode
        const formNode2 = currentDocument?.getNode('form')
        expect(formNode).toEqual(formNode2)
        const createdNode1 = currentDocument?.createNode({
          componentName: 'TextInput',
          props: {
            propA: 'haha2',
            propB: 3,
          },
        })
        const createdNode2 = currentDocument?.createNode({
          componentName: 'TextInput2',
          props: {
            propA: 'haha',
            propB: 3,
          },
        })
        currentDocument?.insertNodes(formNode, [createdNode1, createdNode2], 1)
        expect(nodesMap?.size).toBe(ids.length + 2)
        expect(formNode.children?.length).toBe(5)
        const insertedNode1 = formNode.children?.get(1)
        const insertedNode2 = formNode.children?.get(2)
        expect(insertedNode1?.componentName).toBe('TextInput')
        expect(insertedNode1?.propsData).toEqual({
          propA: 'haha2',
          propB: 3,
        })
        expect(insertedNode2?.componentName).toBe('TextInput2')
        expect(insertedNode2?.propsData).toEqual({
          propA: 'haha',
          propB: 3,
        })
      })
    })
  })

  describe('block ❌ | component ❌ | slot ✅', () => {
    it('basic slot creation', () => {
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
      const nodesMap = currentDocument?.nodesMap
      const ids = getIdsFromSchema(formSchema)
      // Each slot currently adds (1 + children.length) nodes
      const expectedNodeCnt = ids.length + 2
      expect(nodesMap?.size).toBe(expectedNodeCnt)
      // PageHeader
      expect(nodesMap?.get('node_k1ow3cbd')?.slots).toHaveLength(1)
    })
  })
})
