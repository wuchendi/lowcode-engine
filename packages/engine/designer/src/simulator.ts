import type { CanvasRenderer, DragState } from '@cdlab996/lowcode-shared/canvas'
import type {
  ComponentInstance,
  ComponentMetadata,
  NodeInstance,
  Package,
  Scrollable,
  Sensor,
} from '@cdlab996/lowcode-types'
import type { ComponentType } from 'react'
import type { IDesigner, ILocateEvent, Point, ScrollTarget } from './designer'
import type { INode } from './document'
import type { IProject } from './project'

export type AutoFit = '100%'
// eslint-disable-next-line no-redeclare
export const AutoFit = '100%'

export interface IScrollable extends Scrollable {}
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
  instance: ComponentInstance | null
}

/**
 * Simulator control process protocol
 */
export interface ISimulatorHost<P = object> extends Sensor<INode> {
  readonly isSimulator: true

  /**
   * Get boundary dimensions and related info
   */
  readonly viewport: IViewport
  readonly contentWindow?: Window
  readonly contentDocument?: Document
  readonly renderer?: CanvasRenderer

  readonly project: IProject

  readonly designer: IDesigner

  // Set simulator Props
  setProps(props: P): void
  // Set a single Prop
  set(key: string, value: any): void

  // #region ========= drag and drop helpers =============

  /**
   * Set text selection
   */
  setNativeSelection(enableFlag: boolean): void

  /**
   * Show what a drag does; `null` ends it
   */
  setDragging(state: DragState): void

  // #endregion

  /**
   * Scroll the viewport to the node
   */
  scrollToNode(node: INode, detail?: any): void

  /**
   * Describe a component
   */
  generateComponentMetadata(componentName: string): ComponentMetadata

  /**
   * Get the component class from component info
   */
  getComponent(componentName: string): Component | any

  /**
   * Get the node's component instance
   */
  getComponentInstances(node: INode): ComponentInstance[] | null

  getClosestNodeInstance(
    from: ComponentInstance,
    specId?: string,
  ): NodeInstance | null

  computeRect(node: INode): DOMRect | null

  computeComponentInstanceRect(
    instance: ComponentInstance,
    selector?: string,
  ): DOMRect | null

  findDOMNodes(
    instance: ComponentInstance,
    selector?: string,
  ): Array<Element | Text> | null

  getDropContainer(e: ILocateEvent): DropContainer | null

  rerender(): void

  dispose(): void

  setupComponents(library: Package[]): Promise<void>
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
  instance?: ComponentInstance
}
