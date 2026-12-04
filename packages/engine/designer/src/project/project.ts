import type { IEventBus } from '@cdlab996/lowcode-editor-core'
import {
  action,
  computed,
  createModuleEventBus,
  makeObservable,
  observable,
  observableRef,
  observableShallow,
} from '@cdlab996/lowcode-editor-core'
import type {
  IBaseApiProject,
  IPublicTypeComponentsMap,
  IPublicTypeProjectSchema,
  IPublicTypeRootSchema,
  IPublicTypeSimulatorRenderer,
} from '@cdlab996/lowcode-types'
import { IPublicEnumTransformStage } from '@cdlab996/lowcode-types'
import {
  isLowCodeComponentType,
  isProCodeComponentType,
} from '@cdlab996/lowcode-utils'
import type { IDesigner } from '../designer'
import type { IDocumentModel } from '../document'
import { DocumentModel, isDocumentModel } from '../document'
import type { ISimulatorHost } from '../simulator'

export interface IProject
  extends Omit<
    IBaseApiProject<IDocumentModel>,
    | 'simulatorHost'
    | 'importSchema'
    | 'exportSchema'
    | 'openDocument'
    | 'getDocumentById'
    | 'getCurrentDocument'
    | 'addPropsTransducer'
    | 'onRemoveDocument'
    | 'onChangeDocument'
    | 'onSimulatorHostReady'
    | 'onSimulatorRendererReady'
    | 'setI18n'
    | 'setConfig'
    | 'currentDocument'
    | 'selection'
    | 'documents'
    | 'createDocument'
    | 'getDocumentByFileName'
  > {
  get designer(): IDesigner

  get simulator(): ISimulatorHost | null

  get currentDocument(): IDocumentModel | null | undefined

  get documents(): IDocumentModel[]

  get i18n(): {
    [local: string]: {
      [key: string]: any
    }
  }

  mountSimulator(simulator: ISimulatorHost): void

  open(
    doc?: string | IDocumentModel | IPublicTypeRootSchema,
  ): IDocumentModel | null

  getDocumentByFileName(fileName: string): IDocumentModel | null

  createDocument(data?: IPublicTypeRootSchema): IDocumentModel

  load(schema?: IPublicTypeProjectSchema, autoOpen?: boolean | string): void

  getSchema(stage?: IPublicEnumTransformStage): IPublicTypeProjectSchema

  getDocument(id: string): IDocumentModel | null

  onCurrentDocumentChange(fn: (doc: IDocumentModel) => void): () => void

  onSimulatorReady(fn: (simulator: ISimulatorHost) => void): () => void

  onRendererReady(fn: () => void): () => void

  /**
   * Set stored data per field without recording history
   */
  set<T extends keyof IPublicTypeProjectSchema>(
    key: T,
    value: IPublicTypeProjectSchema[T],
  ): void
  set(key: string, value: unknown): void

  /**
   * Get stored data per field
   */
  get<T extends keyof IPublicTypeProjectSchema>(
    key: T,
  ): IPublicTypeProjectSchema[T]
  get<T>(key: string): T
  get(key: string): unknown

  checkExclusive(activeDoc: DocumentModel): void

  setRendererReady(renderer: IPublicTypeSimulatorRenderer<any, any>): void
}

export class Project implements IProject {
  private emitter: IEventBus = createModuleEventBus('Project')

  readonly documents: IDocumentModel[] = []

  private data: IPublicTypeProjectSchema = {
    version: '1.0.0',
    componentsMap: [],
    componentsTree: [],
    i18n: {},
  }

  private _simulator?: ISimulatorHost

  private isRendererReady: boolean = false

  /**
   * Simulator
   */
  get simulator(): ISimulatorHost | null {
    return this._simulator || null
  }

  get currentDocument(): IDocumentModel | null | undefined {
    return this.documents.find((doc) => doc.active)
  }

  private _config: any = {}
  get config(): any {
    // TODO: parse layout Component
    return this._config
  }
  set config(value: any) {
    this._config = value
  }

  private _i18n: any = {}
  get i18n(): any {
    return this._i18n
  }
  set i18n(value: any) {
    this._i18n = value || {}
  }

  private documentsMap = new Map<string, DocumentModel>()

  constructor(
    readonly designer: IDesigner,
    schema?: IPublicTypeProjectSchema,
    readonly viewName = 'global',
  ) {
    makeObservable<this, '_config' | '_i18n'>(this, {
      documents: observableShallow,
      currentDocument: computed,
      _config: observable,
      config: computed,
      _i18n: observableRef,
      i18n: computed,
      load: action,
      createDocument: action,
    })
    this.load(schema)
  }

  private getComponentsMap(): IPublicTypeComponentsMap {
    return this.documents.reduce<IPublicTypeComponentsMap>(
      (
        componentsMap: IPublicTypeComponentsMap,
        curDoc: IDocumentModel,
      ): IPublicTypeComponentsMap => {
        const curComponentsMap = curDoc.getComponentsMap()
        if (Array.isArray(curComponentsMap)) {
          curComponentsMap.forEach((item) => {
            const found = componentsMap.find((eItem) => {
              if (
                isProCodeComponentType(eItem) &&
                isProCodeComponentType(item) &&
                eItem.package === item.package &&
                eItem.componentName === item.componentName
              ) {
                return true
              } else if (
                isLowCodeComponentType(eItem) &&
                eItem.componentName === item.componentName
              ) {
                return true
              }
              return false
            })
            if (found) return
            componentsMap.push(item)
          })
        }
        return componentsMap
      },
      [] as IPublicTypeComponentsMap,
    )
  }

  /**
   * Get the whole project schema
   */
  getSchema(
    stage: IPublicEnumTransformStage = IPublicEnumTransformStage.Save,
  ): IPublicTypeProjectSchema {
    return {
      ...this.data,
      componentsMap: this.getComponentsMap(),
      componentsTree: this.documents
        .filter((doc) => !doc.isBlank())
        .map((doc) => doc.export(stage) || ({} as IPublicTypeRootSchema)),
      i18n: this.i18n,
    }
  }

  /**
   * Replace the schema of the current document and trigger the renderer's render
   * @param schema
   */
  setSchema(schema?: IPublicTypeProjectSchema) {
    // FIXME: this does not mirror getSchema, which seems wrong
    const doc = this.documents.find((doc) => doc.active)
    doc && schema?.componentsTree[0] && doc.import(schema?.componentsTree[0])
    this.simulator?.rerender()
  }

  /**
   * Set the whole project schema
   *
   * @param autoOpen true opens a document automatically; a string names the file to open
   */
  load(schema?: IPublicTypeProjectSchema, autoOpen?: boolean | string) {
    this.unload()
    // load new document
    this.data = {
      version: '1.0.0',
      componentsMap: [],
      componentsTree: [],
      i18n: {},
      ...schema,
    }
    this.config = schema?.config || this.config
    this.i18n = schema?.i18n || this.i18n

    if (autoOpen) {
      if (autoOpen === true) {
        // auto open first document or open a blank page
        // this.open(this.data.componentsTree[0]);
        const documentInstances = this.data.componentsTree.map((data) =>
          this.createDocument(data),
        )
        // TODO: read the value from config tabBar for now; later consider whether the whole layout structure can become an engine spec
        if (this.config?.layout?.props?.tabBar?.items?.length > 0) {
          // slice(1) is ugly; fileName is assumed to look like '/fileName'
          documentInstances
            .find(
              (i) =>
                i.fileName ===
                this.config.layout.props.tabBar.items[0].path?.slice(1),
            )
            ?.open()
        } else {
          documentInstances[0].open()
        }
      } else {
        // auto open should be string of fileName
        this.open(autoOpen)
      }
    }
  }

  /**
   * Unload the current project data
   */
  unload() {
    if (this.documents.length < 1) {
      return
    }
    for (let i = this.documents.length - 1; i >= 0; i--) {
      this.documents[i].remove()
    }
  }

  removeDocument(doc: IDocumentModel) {
    const index = this.documents.indexOf(doc)
    if (index < 0) {
      return
    }
    this.documents.splice(index, 1)
    this.documentsMap.delete(doc.id)
  }

  /**
   * Set stored data per field without recording history
   */
  set<T extends keyof IPublicTypeProjectSchema>(
    key: T,
    value: IPublicTypeProjectSchema[T],
  ): void
  set(key: string, value: unknown): void
  set(key: string, value: unknown): void {
    if (key === 'config') {
      this.config = value
    }
    if (key === 'i18n') {
      this.i18n = value
    }
    Object.assign(this.data, { [key]: value })
  }

  /**
   * Set stored data per field
   */
  get<T extends keyof IPublicTypeRootSchema>(key: T): IPublicTypeRootSchema[T]
  get<T>(key: string): T
  get(key: string): unknown
  get(key: string): any {
    if (key === 'config') {
      return this.config
    }
    if (key === 'i18n') {
      return this.i18n
    }
    return Reflect.get(this.data, key)
  }

  getDocument(id: string): IDocumentModel | null {
    // Cannot use this.documentsMap.get(id) here, because in the Lego rollback scenario document.id is changed to another value
    return this.documents.find((doc) => doc.id === id) || null
  }

  getDocumentByFileName(fileName: string): IDocumentModel | null {
    return this.documents.find((doc) => doc.fileName === fileName) || null
  }

  createDocument(data?: IPublicTypeRootSchema): IDocumentModel {
    const doc = new DocumentModel(this, data || this?.data?.componentsTree?.[0])
    this.documents.push(doc)
    this.documentsMap.set(doc.id, doc)
    return doc
  }

  open(
    doc?: string | IDocumentModel | IPublicTypeRootSchema,
  ): IDocumentModel | null {
    if (!doc) {
      const got = this.documents.find((item) => item.isBlank())
      if (got) {
        return got.open()
      }
      doc = this.createDocument()
      return doc.open()
    }
    if (typeof doc === 'string' || typeof doc === 'number') {
      const got = this.documents.find(
        (item) =>
          item.fileName === String(doc) || String(item.id) === String(doc),
      )
      if (got) {
        return got.open()
      }

      const data = this.data.componentsTree.find(
        (data) => data.fileName === String(doc),
      )
      if (data) {
        doc = this.createDocument(data)
        return doc.open()
      }

      return null
    } else if (isDocumentModel(doc)) {
      return doc.open()
    }
    //  else if (isPageSchema(doc)) {
    // Commented out for now; it breaks the diff feature
    // const foundDoc = this.documents.find(curDoc => curDoc?.rootNode?.id && curDoc?.rootNode?.id === doc?.id);
    // if (foundDoc) {
    //   foundDoc.remove();
    // }
    // }

    doc = this.createDocument(doc)
    return doc.open()
  }

  checkExclusive(activeDoc: DocumentModel) {
    this.documents.forEach((doc) => {
      if (doc !== activeDoc) {
        doc.suspense()
      }
    })
    this.emitter.emit('current-document.change', activeDoc)
  }

  closeOthers(opened: DocumentModel) {
    this.documents.forEach((doc) => {
      if (doc !== opened) {
        doc.close()
      }
    })
  }

  mountSimulator(simulator: ISimulatorHost) {
    // TODO: multi-device simulator support
    this._simulator = simulator
    this.emitter.emit('lowcode_engine_simulator_ready', simulator)
  }

  setRendererReady(renderer: any) {
    this.isRendererReady = true
    this.emitter.emit('lowcode_engine_renderer_ready', renderer)
  }

  onSimulatorReady(fn: (args: any) => void): () => void {
    if (this._simulator) {
      fn(this._simulator)
      return () => {}
    }
    this.emitter.on('lowcode_engine_simulator_ready', fn)
    return () => {
      this.emitter.removeListener('lowcode_engine_simulator_ready', fn)
    }
  }

  onRendererReady(fn: () => void): () => void {
    if (this.isRendererReady) {
      fn()
    }
    this.emitter.on('lowcode_engine_renderer_ready', fn)
    return () => {
      this.emitter.removeListener('lowcode_engine_renderer_ready', fn)
    }
  }

  onCurrentDocumentChange(fn: (doc: IDocumentModel) => void): () => void {
    this.emitter.on('current-document.change', fn)
    return () => {
      this.emitter.removeListener('current-document.change', fn)
    }
  }
}
