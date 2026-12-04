import type { INode, ISettingField } from '@cdlab996/lowcode-designer'
import { Designer } from '@cdlab996/lowcode-designer'
import { Editor } from '@cdlab996/lowcode-editor-core'
import type {
  IPublicTypeRootSchema,
  IShellModelFactory,
} from '@cdlab996/lowcode-types'
import { Project } from '../src/api/project'
import { DocumentModel } from '../src/model/document-model'
import { Node } from '../src/model/node'
import { SettingField } from '../src/model/setting-field'

const shellModelFactory: IShellModelFactory = {
  createNode: (node: INode | null | undefined) => Node.create(node),
  createSettingField: (prop: ISettingField) => SettingField.create(prop),
}

const pageSchema = (id: string): IPublicTypeRootSchema => ({
  componentName: 'Page',
  id,
  props: {},
  children: [{ componentName: 'Div', id: `${id}-div`, props: {} }],
})

/** Two documents of one project, sharing one editor event bus. */
function setup() {
  const editor = new Editor()
  const designer = new Designer({ editor, shellModelFactory })
  editor.set('designer' as any, designer)
  const project = new Project(designer.project)
  const docA = project.openDocument(pageSchema('rootA'))!
  const docB = project.openDocument(pageSchema('rootB'))!
  return { docA, docB }
}

describe('DocumentModel.onImportSchema', () => {
  it('delivers only the imports of its own document', () => {
    const { docA, docB } = setup()
    const onImport = vi.fn()
    const dispose = docA.onImportSchema(onImport)

    docB.importSchema(pageSchema('rootB'))
    expect(onImport).not.toHaveBeenCalled()

    const schema = pageSchema('rootA')
    docA.importSchema(schema)
    expect(onImport).toHaveBeenCalledTimes(1)
    expect(onImport).toHaveBeenCalledWith(schema)

    dispose()
    docA.importSchema(pageSchema('rootA'))
    expect(onImport).toHaveBeenCalledTimes(1)
  })
})

describe('DocumentModel.onChangeNodeProp', () => {
  it('delivers only the prop changes of its own document', () => {
    const { docA, docB } = setup()
    const onProp = vi.fn()
    const dispose = docA.onChangeNodeProp(onProp)

    docB.getNodeById('rootB-div')!.setPropValue('title', 'B')
    expect(onProp).not.toHaveBeenCalled()

    docA.getNodeById('rootA-div')!.setPropValue('title', 'A')
    expect(onProp).toHaveBeenCalledTimes(1)
    expect(onProp.mock.calls[0][0]).toMatchObject({
      key: 'title',
      newValue: 'A',
      node: { id: 'rootA-div' },
    })

    dispose()
    docA.getNodeById('rootA-div')!.setPropValue('title', 'A2')
    expect(onProp).toHaveBeenCalledTimes(1)
  })
})

describe('DocumentModel.onDropLocationChanged', () => {
  it('delivers the shell document model', () => {
    const editor = new Editor()
    const designer = new Designer({ editor, shellModelFactory })
    const doc = designer.project.open(pageSchema('root'))!
    const shellDoc = DocumentModel.create(doc)!
    const onDrop = vi.fn()
    shellDoc.onDropLocationChanged(onDrop)

    doc.dropLocation = null
    expect(onDrop).toHaveBeenCalledTimes(1)
    expect(onDrop.mock.calls[0][0]).toBe(shellDoc)
  })
})
