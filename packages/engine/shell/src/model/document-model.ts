import type {
  IDropLocation,
  IDocumentModel as InnerDocumentModel,
  INode as InnerNode,
} from '@cdlab996/lowcode-designer'
import type {
  IPublicApiProject,
  IPublicModelDetecting,
  IPublicModelDocumentModel,
  IPublicModelDropLocation,
  IPublicModelEditor,
  IPublicModelHistory,
  IPublicModelModalNodesManager,
  IPublicModelNode,
  IPublicModelSelection,
  IPublicTypeDisposable,
  IPublicTypeDragNodeDataObject,
  IPublicTypeDragNodeObject,
  IPublicTypeNodeSchema,
  IPublicTypeOnChangeOptions,
  IPublicTypePropChangeOptions,
  IPublicTypeRootSchema,
} from '@cdlab996/lowcode-types'
import { GlobalEvent, IPublicEnumTransformStage } from '@cdlab996/lowcode-types'
import { isDragNodeObject } from '@cdlab996/lowcode-utils'
import { Project as ShellProject } from '../api'
import { documentSymbol, editorSymbol, nodeSymbol } from '../symbols'
import { Detecting as ShellDetecting } from './detecting'
import { DropLocation as ShellDropLocation } from './drop-location'
import { History as ShellHistory } from './history'
import { ModalNodesManager } from './modal-nodes-manager'
import { Node as ShellNode } from './node'
import { Prop as ShellProp } from './prop'
import { Selection as ShellSelection } from './selection'

const shellDocSymbol = Symbol('shellDocSymbol')

export class DocumentModel implements IPublicModelDocumentModel {
  private readonly [documentSymbol]: InnerDocumentModel
  private readonly [editorSymbol]: IPublicModelEditor
  private _focusNode: IPublicModelNode | null
  selection: IPublicModelSelection
  detecting: IPublicModelDetecting
  history: IPublicModelHistory

  constructor(document: InnerDocumentModel) {
    this[documentSymbol] = document
    this[editorSymbol] = document.designer?.editor as IPublicModelEditor
    this.selection = new ShellSelection(document)
    this.detecting = new ShellDetecting(document)
    this.history = new ShellHistory(document)

    this._focusNode = ShellNode.create(this[documentSymbol].focusNode)
  }

  static create(
    document: InnerDocumentModel | undefined | null,
  ): IPublicModelDocumentModel | null {
    if (!document) {
      return null
    }
    if (document[shellDocSymbol]) {
      return (document as any)[shellDocSymbol]
    }
    const shellDoc = new DocumentModel(document)
    document[shellDocSymbol] = shellDoc
    return shellDoc
  }

  /**
   * id
   */
  get id(): string {
    return this[documentSymbol].id
  }

  set id(id) {
    this[documentSymbol].id = id
  }

  /**
   * Get the project this document belongs to
   * @returns
   */
  get project(): IPublicApiProject {
    return ShellProject.create(this[documentSymbol].project)
  }

  /**
   * Get the root node of the document
   * root node of this documentModel
   * @returns
   */
  get root(): IPublicModelNode | null {
    return ShellNode.create(this[documentSymbol].rootNode)
  }

  get focusNode(): IPublicModelNode | null {
    return this._focusNode || this.root
  }

  set focusNode(node: IPublicModelNode | null) {
    this._focusNode = node
    this[editorSymbol].eventBus.emit('shell.document.focusNodeChanged', {
      document: this,
      focusNode: node,
    })
  }

  /**
   * Get a Map of all nodes in the document, keyed by nodeId
   * get map of all nodes , using node.id as key
   */
  get nodesMap(): Map<string, IPublicModelNode> {
    const map = new Map<string, IPublicModelNode>()
    for (let id of this[documentSymbol].nodesMap.keys()) {
      map.set(id, this.getNodeById(id)!)
    }
    return map
  }

  /**
   * Modal node manager
   */
  get modalNodesManager(): IPublicModelModalNodesManager | null {
    return ModalNodesManager.create(this[documentSymbol].modalNodesManager)
  }

  get dropLocation(): IPublicModelDropLocation | null {
    return ShellDropLocation.create(this[documentSymbol].dropLocation)
  }

  set dropLocation(loc: IPublicModelDropLocation | null) {
    this[documentSymbol].dropLocation = loc as IDropLocation | null
  }

  /**
   * Get the Node instance by nodeId
   * get node instance by nodeId
   * @param {string} nodeId
   */
  getNodeById(nodeId: string): IPublicModelNode | null {
    return ShellNode.create(this[documentSymbol].getNode(nodeId))
  }

  /**
   * Import a schema
   * @param schema
   */
  importSchema(schema: IPublicTypeRootSchema): void {
    this[documentSymbol].import(schema)
    this[editorSymbol].eventBus.emit('shell.document.importSchema', {
      document: this,
      schema,
    })
  }

  /**
   * Export the schema
   * @param stage
   * @returns
   */
  exportSchema(
    stage: IPublicEnumTransformStage = IPublicEnumTransformStage.Render,
  ): IPublicTypeRootSchema | undefined {
    return this[documentSymbol].export(stage)
  }

  /**
   * Insert a node
   * @param parent
   * @param thing
   * @param at
   * @param copy
   * @returns
   */
  insertNode(
    parent: IPublicModelNode,
    thing: IPublicModelNode,
    at?: number | null | undefined,
    copy?: boolean | undefined,
  ): IPublicModelNode | null {
    const node = this[documentSymbol].insertNode(
      (parent as any)[nodeSymbol] ? (parent as any)[nodeSymbol] : parent,
      (thing as any)?.[nodeSymbol] ? (thing as any)[nodeSymbol] : thing,
      at,
      copy,
    )
    return ShellNode.create(node)
  }

  /**
   * Create a node
   * @param data
   * @returns
   */
  createNode<T = IPublicModelNode, S = IPublicTypeNodeSchema>(
    data: S,
  ): T | null {
    return ShellNode.create(
      this[documentSymbol].createNode(data as IPublicTypeNodeSchema),
    ) as T | null
  }

  /**
   * Remove the given node / node id
   * @param idOrNode
   */
  removeNode(idOrNode: string | IPublicModelNode): void {
    this[documentSymbol].removeNode(idOrNode as any)
  }

  /**
   * componentsMap of documentModel
   * @param extraComps
   * @returns
   */
  getComponentsMap(extraComps?: string[]): any {
    return this[documentSymbol].getComponentsMap(extraComps)
  }

  /**
   * Check whether the drop target can accept the dragged object
   * @param dropTarget the drop target node
   * @param dragObject the dragged object
   * @returns boolean whether it can be dropped
   */
  checkNesting(
    dropTarget: IPublicModelNode,
    dragObject: IPublicTypeDragNodeObject | IPublicTypeDragNodeDataObject,
  ): boolean {
    let innerDragObject = dragObject
    if (isDragNodeObject(dragObject)) {
      innerDragObject.nodes = innerDragObject.nodes?.map(
        (node: IPublicModelNode) => (node as any)[nodeSymbol] || node,
      )
    }
    return this[documentSymbol].checkNesting(
      ((dropTarget as any)[nodeSymbol] || dropTarget) as any,
      innerDragObject as any,
    )
  }

  /**
   * Node added event of the current document
   */
  onAddNode(fn: (node: IPublicModelNode) => void): IPublicTypeDisposable {
    return this[documentSymbol].onNodeCreate((node: InnerNode) => {
      fn(ShellNode.create(node)!)
    })
  }

  /**
   * Node added event of the current document, fired after the node is mounted on the document
   */
  onMountNode(
    fn: (payload: { node: IPublicModelNode }) => void,
  ): IPublicTypeDisposable {
    return this[documentSymbol].onMountNode(({ node }) => {
      fn({ node: ShellNode.create(node)! })
    })
  }

  /**
   * Node removed event of the current document
   */
  onRemoveNode(fn: (node: IPublicModelNode) => void): IPublicTypeDisposable {
    return this[documentSymbol].onNodeDestroy((node: InnerNode) => {
      fn(ShellNode.create(node)!)
    })
  }

  /**
   * Hover change event of the current document
   */
  onChangeDetecting(
    fn: (node: IPublicModelNode) => void,
  ): IPublicTypeDisposable {
    return this[documentSymbol].designer.detecting.onDetectingChange(
      (node: InnerNode) => {
        fn(ShellNode.create(node)!)
      },
    )
  }

  /**
   * Selection change event of the current document
   */
  onChangeSelection(fn: (ids: string[]) => void): IPublicTypeDisposable {
    return this[documentSymbol].selection.onSelectionChange((ids: string[]) => {
      fn(ids)
    })
  }

  /**
   * Node visibility change event of the current document
   * @param fn
   */
  onChangeNodeVisible(
    fn: (node: IPublicModelNode, visible: boolean) => void,
  ): IPublicTypeDisposable {
    return this[documentSymbol].onChangeNodeVisible(
      (node: InnerNode, visible: boolean) => {
        fn(ShellNode.create(node)!, visible)
      },
    )
  }

  /**
   * Node children change event of the current document
   * @param fn
   */
  onChangeNodeChildren(
    fn: (info: IPublicTypeOnChangeOptions) => void,
  ): IPublicTypeDisposable {
    return this[documentSymbol].onChangeNodeChildren(
      (info?: IPublicTypeOnChangeOptions<InnerNode>) => {
        if (!info) {
          return
        }
        fn({
          type: info.type,
          node: ShellNode.create(info.node)!,
        })
      },
    )
  }

  /**
   * Node prop change event of the current document
   * @param fn
   */
  onChangeNodeProp(
    fn: (info: IPublicTypePropChangeOptions) => void,
  ): IPublicTypeDisposable {
    const callback = (info: GlobalEvent.Node.Prop.ChangeOptions) => {
      if ((info.node as any)?.document !== this[documentSymbol]) return
      fn({
        key: info.key,
        oldValue: info.oldValue,
        newValue: info.newValue,
        prop: ShellProp.create(info.prop)!,
        node: ShellNode.create(info.node as any)!,
      })
    }
    this[editorSymbol].on(GlobalEvent.Node.Prop.InnerChange, callback)

    return () => {
      this[editorSymbol].off(GlobalEvent.Node.Prop.InnerChange, callback)
    }
  }

  /**
   * import schema event
   * @param fn
   */
  onImportSchema(
    fn: (schema: IPublicTypeRootSchema) => void,
  ): IPublicTypeDisposable {
    return this[editorSymbol].eventBus.on(
      'shell.document.importSchema',
      (payload) => {
        const { document, schema } = payload
        if (document === this) fn(schema)
      },
    )
  }

  isDetectingNode(node: IPublicModelNode): boolean {
    return this.detecting.current === node
  }

  onFocusNodeChanged(
    fn: (doc: IPublicModelDocumentModel, focusNode: IPublicModelNode) => void,
  ): IPublicTypeDisposable {
    if (!fn) {
      return () => {}
    }
    return this[editorSymbol].eventBus.on(
      'shell.document.focusNodeChanged',
      (payload) => {
        const { document, focusNode } = payload
        fn(document, focusNode)
      },
    )
  }

  onDropLocationChanged(
    fn: (doc: IPublicModelDocumentModel) => void,
  ): IPublicTypeDisposable {
    if (!fn) {
      return () => {}
    }
    return this[editorSymbol].eventBus.on(
      'document.dropLocation.changed',
      (payload) => {
        const { document } = payload
        fn(DocumentModel.create(document)!)
      },
    )
  }
}
