import type {
  IPublicModelSensor,
  IPublicTypeComponentInstance,
  IPublicTypeComponentMetadata,
  IPublicTypeNodeInstance,
  IPublicTypeNodeSchema,
  IPublicTypePackage,
  IPublicTypeScrollable,
} from '@cdlab996/lowcode-types'
import type { ComponentType } from 'react'
import type { BuiltinSimulatorRenderer } from './builtin-simulator/renderer'
import type { IDesigner, ILocateEvent, Point, ScrollTarget } from './designer'
import type { INode } from './document'
import type { IProject } from './project'

export type AutoFit = '100%'
// eslint-disable-next-line no-redeclare
export const AutoFit = '100%'

export interface IScrollable extends IPublicTypeScrollable {}
export interface IViewport extends IScrollable {
  /**
   * Viewport size
   */
  width: number
  height: number

  /**
   * Content size
   */
  contentWidth: number | AutoFit
  contentHeight: number | AutoFit

  /**
   * Content scale
   */
  scale: number

  /**
   * Viewport rect
   */
  readonly bounds: DOMRect

  /**
   * Content rect
   */
  readonly contentBounds: DOMRect

  /**
   * Viewport scroll target
   */
  readonly scrollTarget?: ScrollTarget

  /**
   * Whether it is scrolling
   */
  readonly scrolling: boolean

  /**
   * Current content scroll X
   */
  readonly scrollX: number

  /**
   * Current content scroll Y
   */
  readonly scrollY: number

  /**
   * Convert global coordinates to local coordinates
   */
  toLocalPoint(point: Point): Point

  /**
   * Convert local coordinates to global coordinates
   */
  toGlobalPoint(point: Point): Point
}

export interface DropContainer {
  container: INode
  instance: IPublicTypeComponentInstance
}

/**
 * Simulator control process protocol
 */
export interface ISimulatorHost<P = object> extends IPublicModelSensor<INode> {
  readonly isSimulator: true

  /**
   * Get boundary dimensions and related info
   */
  readonly viewport: IViewport
  readonly contentWindow?: Window
  readonly contentDocument?: Document
  readonly renderer?: BuiltinSimulatorRenderer

  readonly project: IProject

  readonly designer: IDesigner

  // dependsAsset // like react jQuery lodash
  // themesAsset
  // componentsAsset
  // simulatorUrl //
  // utils, dataSource, constants simulation
  //
  // later:
  // layout: ComponentName
  // Get block code, passed via components, can be fetched asynchronously
  // Set simulator Props
  setProps(props: P): void
  // Set a single Prop
  set(key: string, value: any): void

  setSuspense(suspensed: boolean): void

  // #region ========= drag and drop helpers =============

  /**
   * Set text selection
   */
  setNativeSelection(enableFlag: boolean): void

  /**
   * Set the dragging state
   */
  setDraggingState(state: boolean): void

  /**
   * Set the copy state
   */
  setCopyState(state: boolean): void

  /**
   * Clear all states: dragging and copy
   */
  clearState(): void

  // #endregion

  /**
   * Scroll the viewport to the node
   */
  scrollToNode(node: INode, detail?: any): void

  /**
   * Describe a component
   */
  generateComponentMetadata(componentName: string): IPublicTypeComponentMetadata

  /**
   * Get the component class from component info
   */
  getComponent(componentName: string): Component | any

  /**
   * Get the node's component instance
   */
  getComponentInstances(node: INode): IPublicTypeComponentInstance[] | null

  /**
   * Create a component class from a schema
   */
  createComponent(schema: IPublicTypeNodeSchema): Component | null

  /**
   * Get the node's component runtime context
   */
  getComponentContext(node: INode): object | null

  getClosestNodeInstance(
    from: IPublicTypeComponentInstance,
    specId?: string,
  ): IPublicTypeNodeInstance | null

  computeRect(node: INode): DOMRect | null

  computeComponentInstanceRect(
    instance: IPublicTypeComponentInstance,
    selector?: string,
  ): DOMRect | null

  findDOMNodes(
    instance: IPublicTypeComponentInstance,
    selector?: string,
  ): Array<Element | Text> | null

  getDropContainer(e: ILocateEvent): DropContainer | null

  postEvent(evtName: string, evtData: any): void

  rerender(): void

  /**
   * Destroy
   */
  purge(): void

  setupComponents(library: IPublicTypePackage[]): Promise<void>
}

export function isSimulatorHost(obj: any): obj is ISimulatorHost {
  return obj && obj.isSimulator
}

/**
 * Component class definition
 */
export type Component = ComponentType<any> | object

export interface INodeSelector {
  node: INode
  instance?: IPublicTypeComponentInstance
}
