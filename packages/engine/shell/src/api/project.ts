import type { IProject as InnerProject } from '@cdlab996/lowcode-designer'
import { TransactionsToken } from '@cdlab996/lowcode-engine-core'
import type { Disposables } from '@cdlab996/lowcode-shared'
import type {
  Dispose,
  ProjectSchema,
  PropsTransducer,
  DocumentModel as PublicDocumentModel,
  Project as PublicProject,
  RootSchema,
} from '@cdlab996/lowcode-types'
import { TransformStage } from '@cdlab996/lowcode-types'
import { DocumentModel as ShellDocumentModel } from '../model'
import { documentSymbol, projectSymbol } from '../symbols'

const innerProjectSymbol = Symbol('innerProject')
export class Project implements PublicProject {
  private readonly [innerProjectSymbol]: InnerProject
  get [projectSymbol](): InnerProject {
    return this[innerProjectSymbol]
  }

  constructor(
    project: InnerProject,
    private readonly disposables?: Disposables,
  ) {
    this[innerProjectSymbol] = project
  }

  private own(release: Dispose): Dispose {
    return this.disposables?.add(release) ?? release
  }

  static create(project: InnerProject) {
    return new Project(project)
  }

  /**
   * Get the current document
   * @returns
   */
  get currentDocument(): PublicDocumentModel | null {
    return ShellDocumentModel.create(this[projectSymbol].currentDocument)
  }

  /**
   * Get all documents of the current project
   * @returns
   */
  get documents(): PublicDocumentModel[] {
    return this[projectSymbol].documents.map(
      (doc) => ShellDocumentModel.create(doc)!,
    )
  }

  /**
   * Open a document
   * @param doc
   * @returns
   */
  openDocument(doc?: string | RootSchema | undefined) {
    const documentModel = this[projectSymbol].open(doc)
    if (!documentModel) {
      return null
    }
    return ShellDocumentModel.create(documentModel)
  }

  /**
   * Create a document
   * @param data
   * @returns
   */
  createDocument(data?: RootSchema): PublicDocumentModel | null {
    const doc = this[projectSymbol].createDocument(data)
    return ShellDocumentModel.create(doc)
  }

  /**
   * Remove a document
   * @param doc
   */
  removeDocument(doc: PublicDocumentModel) {
    ;(doc as any)[documentSymbol].remove()
  }

  /**
   * Get a document by fileName
   * @param fileName
   * @returns
   */
  getDocumentByFileName(fileName: string): PublicDocumentModel | null {
    const innerDocumentModel =
      this[projectSymbol].getDocumentByFileName(fileName)
    return ShellDocumentModel.create(innerDocumentModel)
  }

  /**
   * Get a document by id
   * @param id
   * @returns
   */
  getDocumentById(id: string): PublicDocumentModel | null {
    return ShellDocumentModel.create(this[projectSymbol].getDocument(id))
  }

  /**
   * Export the project
   * @returns
   */
  exportSchema(stage: TransformStage = TransformStage.Render) {
    return this[projectSymbol].getSchema(stage)
  }

  /**
   * Import a project
   * @param schema the project data to import
   */
  importSchema(schema?: ProjectSchema): void {
    this[projectSymbol].load(schema, true)
  }

  /**
   * Add a pipeline function for a property
   * @param transducer
   * @param stage
   */
  addPropsTransducer(
    transducer: PropsTransducer,
    stage: TransformStage,
  ): Dispose {
    return this.own(
      this[projectSymbol].designer.addPropsReducer(transducer, stage),
    )
  }

  /**
   * Bind the document removal event
   * @param fn
   * @returns
   */
  onRemoveDocument(fn: (data: { id: string }) => void): Dispose {
    return this.own(
      this[projectSymbol].designer.events.on(
        'designer.document.remove',
        (data: { id: string }) => fn(data),
      ),
    )
  }

  /**
   * Document change event of the current project
   */
  onChangeDocument(fn: (doc: PublicDocumentModel) => void): Dispose {
    const offFn = this[projectSymbol].onCurrentDocumentChange((originalDoc) => {
      fn(ShellDocumentModel.create(originalDoc)!)
    })
    if (this[projectSymbol].currentDocument) {
      fn(ShellDocumentModel.create(this[projectSymbol].currentDocument)!)
    }
    return this.own(offFn)
  }

  /**
   * Set a field of the project schema
   */
  set<K extends keyof ProjectSchema>(key: K, value: ProjectSchema[K]): void {
    this[projectSymbol].set(key, value)
  }

  /**
   * Get a field of the project schema
   */
  get<K extends keyof ProjectSchema>(key: K): ProjectSchema[K] {
    return this[projectSymbol].get(key) as ProjectSchema[K]
  }

  transaction(fn: () => void): void {
    this[projectSymbol].designer.services
      .get(TransactionsToken)
      .executeTransaction(fn)
  }
}
