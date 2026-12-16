import type { IProject as InnerProject } from '@cdlab996/lowcode-designer'
import { TransactionsToken } from '@cdlab996/lowcode-engine-core'
import type { Disposables } from '@cdlab996/lowcode-shared'
import type {
  IPublicApiProject,
  IPublicModelDocumentModel,
  IPublicTypeDisposable,
  IPublicTypeProjectSchema,
  IPublicTypePropsTransducer,
  IPublicTypeRootSchema,
} from '@cdlab996/lowcode-types'
import { IPublicEnumTransformStage } from '@cdlab996/lowcode-types'
import { DocumentModel as ShellDocumentModel } from '../model'
import { documentSymbol, projectSymbol } from '../symbols'

const innerProjectSymbol = Symbol('innerProject')
export class Project implements IPublicApiProject {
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

  private own(release: IPublicTypeDisposable): IPublicTypeDisposable {
    return this.disposables?.add(release) ?? release
  }

  static create(project: InnerProject) {
    return new Project(project)
  }

  /**
   * Get the current document
   * @returns
   */
  get currentDocument(): IPublicModelDocumentModel | null {
    return ShellDocumentModel.create(this[projectSymbol].currentDocument)
  }

  /**
   * Get all documents of the current project
   * @returns
   */
  get documents(): IPublicModelDocumentModel[] {
    return this[projectSymbol].documents.map(
      (doc) => ShellDocumentModel.create(doc)!,
    )
  }

  /**
   * Open a document
   * @param doc
   * @returns
   */
  openDocument(doc?: string | IPublicTypeRootSchema | undefined) {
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
  createDocument(
    data?: IPublicTypeRootSchema,
  ): IPublicModelDocumentModel | null {
    const doc = this[projectSymbol].createDocument(data)
    return ShellDocumentModel.create(doc)
  }

  /**
   * Remove a document
   * @param doc
   */
  removeDocument(doc: IPublicModelDocumentModel) {
    ;(doc as any)[documentSymbol].remove()
  }

  /**
   * Get a document by fileName
   * @param fileName
   * @returns
   */
  getDocumentByFileName(fileName: string): IPublicModelDocumentModel | null {
    const innerDocumentModel =
      this[projectSymbol].getDocumentByFileName(fileName)
    return ShellDocumentModel.create(innerDocumentModel)
  }

  /**
   * Get a document by id
   * @param id
   * @returns
   */
  getDocumentById(id: string): IPublicModelDocumentModel | null {
    return ShellDocumentModel.create(this[projectSymbol].getDocument(id))
  }

  /**
   * Export the project
   * @returns
   */
  exportSchema(
    stage: IPublicEnumTransformStage = IPublicEnumTransformStage.Render,
  ) {
    return this[projectSymbol].getSchema(stage)
  }

  /**
   * Import a project
   * @param schema the project data to import
   */
  importSchema(schema?: IPublicTypeProjectSchema): void {
    this[projectSymbol].load(schema, true)
  }

  /**
   * Add a pipeline function for a property
   * @param transducer
   * @param stage
   */
  addPropsTransducer(
    transducer: IPublicTypePropsTransducer,
    stage: IPublicEnumTransformStage,
  ): IPublicTypeDisposable {
    return this.own(
      this[projectSymbol].designer.addPropsReducer(transducer, stage),
    )
  }

  /**
   * Bind the document removal event
   * @param fn
   * @returns
   */
  onRemoveDocument(fn: (data: { id: string }) => void): IPublicTypeDisposable {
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
  onChangeDocument(
    fn: (doc: IPublicModelDocumentModel) => void,
  ): IPublicTypeDisposable {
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
  set<K extends keyof IPublicTypeProjectSchema>(
    key: K,
    value: IPublicTypeProjectSchema[K],
  ): void {
    this[projectSymbol].set(key, value)
  }

  /**
   * Get a field of the project schema
   */
  get<K extends keyof IPublicTypeProjectSchema>(
    key: K,
  ): IPublicTypeProjectSchema[K] {
    return this[projectSymbol].get(key) as IPublicTypeProjectSchema[K]
  }

  transaction(fn: () => void): void {
    this[projectSymbol].designer.services
      .get(TransactionsToken)
      .executeTransaction(fn)
  }
}
