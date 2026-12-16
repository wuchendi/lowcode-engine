import type { IPublicEnumTransformStage } from '../enum'
import type { IPublicModelDocumentModel } from '../model'
import type {
  IPublicTypeDisposable,
  IPublicTypeProjectSchema,
  IPublicTypePropsTransducer,
  IPublicTypeRootSchema,
} from '../type'

export interface IBaseApiProject<DocumentModel> {
  /**
   * get current document
   */
  get currentDocument(): DocumentModel | null

  /**
   * get all documents of this project
   * @returns
   */
  get documents(): DocumentModel[]

  /**
   * open a document
   * @param doc
   * @returns
   */
  openDocument(
    doc?: string | IPublicTypeRootSchema | undefined,
  ): DocumentModel | null

  /**
   * create a document
   * @param data
   * @returns
   */
  createDocument(data?: IPublicTypeRootSchema): DocumentModel | null

  /**
   * remove a document
   * @param doc
   */
  removeDocument(doc: DocumentModel): void

  /**
   * get a document by filename
   * @param fileName
   * @returns
   */
  getDocumentByFileName(fileName: string): DocumentModel | null

  /**
   * get a document by id
   * @param id
   * @returns
   */
  getDocumentById(id: string): DocumentModel | null

  /**
   * export project to schema
   * @returns
   */
  exportSchema(stage?: IPublicEnumTransformStage): IPublicTypeProjectSchema

  /**
   * import schema to project
   * @param schema project data to import
   */
  importSchema(schema?: IPublicTypeProjectSchema): void

  /**
   * add a transducer to process prop
   * @param transducer
   * @param stage
   */
  addPropsTransducer(
    transducer: IPublicTypePropsTransducer,
    stage: IPublicEnumTransformStage,
  ): IPublicTypeDisposable

  /**
   * set callback for event onDocumentRemoved
   * @param fn
   * @since v1.0.16
   */
  onRemoveDocument(fn: (data: { id: string }) => void): IPublicTypeDisposable

  /**
   * set callback for event onDocumentChanged
   */
  onChangeDocument(fn: (doc: DocumentModel) => void): IPublicTypeDisposable

  /**
   * Sets a field of the project schema (`utils`, `constants`, `css`, ...),
   * kept in the exported schema. The pages and the components map come from
   * the documents.
   */
  set<K extends ProjectField>(key: K, value: IPublicTypeProjectSchema[K]): void

  /** A field of the project schema. */
  get<K extends ProjectField>(key: K): IPublicTypeProjectSchema[K]

  /** Runs `fn`, which makes many changes, and then renders the canvas once. */
  transaction(fn: () => void): void
}

type ProjectField = Exclude<
  keyof IPublicTypeProjectSchema,
  'componentsTree' | 'componentsMap'
>

export interface IPublicApiProject
  extends IBaseApiProject<IPublicModelDocumentModel> {}
