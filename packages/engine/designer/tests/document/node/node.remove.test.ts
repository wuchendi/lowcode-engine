import cloneDeep from 'lodash/cloneDeep'
import set from 'lodash/set'
import '../../fixtures/window'
import { Designer } from '../../../src/designer/designer'
import { Project } from '../../../src/project/project'
import formSchema from '../../fixtures/schema/form'
import { getIdsFromSchema } from '../../utils'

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

describe('node model removal', () => {
  it('remove a leaf node', () => {
    const project = new Project(designer, {
      componentsTree: [formSchema],
    })
    project.open()
    expect(project).toBeTruthy()
    const { currentDocument } = project
    const { nodesMap } = currentDocument
    const ids = getIdsFromSchema(formSchema)
    const originalNodeCnt = ids.length
    expect(nodesMap.size).toBe(originalNodeCnt)

    currentDocument?.removeNode('node_k1ow3cbn')
    // Button#1
    expect(nodesMap.size).toBe(originalNodeCnt - 1)

    currentDocument?.removeNode(nodesMap.get('node_k1ow3cbp'))
    // Button#2
    expect(nodesMap.size).toBe(originalNodeCnt - 2)

    currentDocument?.removeNode('unexisting_node')
    expect(nodesMap.size).toBe(originalNodeCnt - 2)
  })

  it('remove a leaf node with slots', () => {
    const formSchemaWithSlot = set(
      cloneDeep(formSchema),
      'children[1].children[0].children[2].children[1].props.greeting.type',
      'JSSlot',
    )
    const project = new Project(designer, {
      componentsTree: [formSchemaWithSlot],
    })
    project.open()
    expect(project).toBeTruthy()
    const { currentDocument } = project
    const { nodesMap } = currentDocument
    const ids = getIdsFromSchema(formSchema)
    const originalNodeCnt = ids.length + 2
    expect(nodesMap.size).toBe(originalNodeCnt)

    currentDocument?.removeNode('node_k1ow3cbp')
    // Button + Slot + Text
    expect(nodesMap.size).toBe(originalNodeCnt - 3)
  })

  it('remove a branch node', () => {
    const project = new Project(designer, {
      componentsTree: [formSchema],
    })
    project.open()
    expect(project).toBeTruthy()
    const { currentDocument } = project
    const { nodesMap } = currentDocument
    const ids = getIdsFromSchema(formSchema)
    const originalNodeCnt = ids.length
    expect(nodesMap.size).toBe(originalNodeCnt)

    currentDocument?.removeNode('node_k1ow3cbo')
    // Div + 2 * Button
    expect(nodesMap.size).toBe(originalNodeCnt - 3)
  })

  it('remove a branch node with slots', () => {
    const formSchemaWithSlot = set(
      cloneDeep(formSchema),
      'children[1].children[0].children[2].children[1].props.greeting.type',
      'JSSlot',
    )
    const project = new Project(designer, {
      componentsTree: [formSchemaWithSlot],
    })
    project.open()
    expect(project).toBeTruthy()
    const { currentDocument } = project
    const { nodesMap } = currentDocument
    const ids = getIdsFromSchema(formSchema)
    const originalNodeCnt = ids.length + 2
    expect(nodesMap.size).toBe(originalNodeCnt)

    currentDocument?.removeNode('node_k1ow3cbo')
    // Div + 2 * Button + Slot + Text
    expect(nodesMap.size).toBe(originalNodeCnt - 5)
  })
})
