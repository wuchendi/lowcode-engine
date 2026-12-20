import '../../fixtures/window'
import { createServices } from '@cdlab996/lowcode-engine-core'
import { shellModelFactory } from '../../../../engine/src/shell-model-factory'
import { Designer } from '../../../src/designer/designer'
import { DocumentModel } from '../../../src/document/document-model'
import formSchema from '../../fixtures/schema/form'

function createDocument() {
  const designer = new Designer({
    services: createServices(),
    shellModelFactory,
  })
  return new DocumentModel(designer.project, formSchema as any)
}

describe('DocumentModel event switch', () => {
  it('turns the events back on after an import that throws', () => {
    const doc = createDocument()
    const onCreate = vi.fn()
    doc.onNodeCreate(onCreate)

    vi.spyOn(doc.rootNode!, 'import').mockImplementationOnce(() => {
      throw new Error('broken schema')
    })
    expect(() => doc.import(formSchema as any)).toThrow('broken schema')
    expect(onCreate).not.toHaveBeenCalled()

    doc.createNode({ componentName: 'Div' })
    expect(onCreate).toHaveBeenCalledTimes(1)
  })

  it('keeps the events of another document on during an import', () => {
    const importing = createDocument()
    const other = createDocument()
    const onImportingCreate = vi.fn()
    const onOtherCreate = vi.fn()
    const onOtherPropChange = vi.fn()
    importing.onNodeCreate(onImportingCreate)
    other.onNodeCreate(onOtherCreate)
    other.getNode('form')!.onPropChange(onOtherPropChange)

    // runs inside the import of the first document
    vi.spyOn(importing.modalNodesManager, 'setNodes').mockImplementationOnce(
      () => {
        other.createNode({ componentName: 'Div' })
        other.getNode('form')!.emitPropChange({} as any)
      },
    )
    importing.import(formSchema as any)

    expect(onImportingCreate).not.toHaveBeenCalled()
    expect(onOtherCreate).toHaveBeenCalledTimes(1)
    expect(onOtherPropChange).toHaveBeenCalledTimes(1)
  })

  it('keeps the events off until the outer import ends', () => {
    const doc = createDocument()
    const onCreate = vi.fn()
    doc.onNodeCreate(onCreate)

    // runs inside the outer import, after the nested one ended
    vi.spyOn(doc.modalNodesManager, 'setNodes').mockImplementationOnce(() => {
      doc.import(formSchema as any)
      doc.createNode({ componentName: 'Div' })
    })
    doc.import(formSchema as any)
    expect(onCreate).not.toHaveBeenCalled()

    doc.createNode({ componentName: 'Div' })
    expect(onCreate).toHaveBeenCalledTimes(1)
  })
})
