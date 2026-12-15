import type { IPublicEnumTransformStage } from '../enum'
import type { IPublicModelDocumentModel } from '../model'
import type {
  IPublicTypeAppConfig,
  IPublicTypeDisposable,
  IPublicTypeProjectSchema,
  IPublicTypePropsTransducer,
  IPublicTypeRootSchema,
} from '../type'
import type { IPublicApiSimulatorHost } from './'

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
   * get simulator host
   */
  get simulatorHost(): IPublicApiSimulatorHost | null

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
   * get current document
   * @returns
   */
  getCurrentDocument(): DocumentModel | null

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
   * set callback for event onSimulatorHostReady
   */
  onSimulatorHostReady(
    fn: (host: IPublicApiSimulatorHost) => void,
  ): IPublicTypeDisposable

  /**
   * set callback for event onSimulatorRendererReady
   */
  onSimulatorRendererReady(fn: () => void): IPublicTypeDisposable

  /**
   * Data shape: { [locale]: { [key]: message } },
   * e.g. { 'zh-CN': { hello: '你好' }, 'en-US': { hello: 'Hello' } }
   *
   * set I18n data for this project
   * @param value object
   * @since v1.0.17
   */
  setI18n(value: object): void

  /**
   * set config data for this project
   * @param value object
   * @since v1.1.4
   */
  setConfig<T extends keyof IPublicTypeAppConfig>(
    key: T,
    value: IPublicTypeAppConfig[T],
  ): void
  setConfig(value: IPublicTypeAppConfig): void

  /**
   * Sets a field of the project schema (`utils`, `constants`, `css`, ...),
   * kept in the exported schema. The pages and the components map come from
   * the documents.
   */
  set<K extends ProjectField>(key: K, value: IPublicTypeProjectSchema[K]): void

  /** A field of the project schema. */
  get<K extends ProjectField>(key: K): IPublicTypeProjectSchema[K]
}

type ProjectField = Exclude<
  keyof IPublicTypeProjectSchema,
  'componentsTree' | 'componentsMap'
>

export interface IPublicApiProject
  extends IBaseApiProject<IPublicModelDocumentModel> {}
