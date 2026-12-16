import type {
  ComponentInstance,
  DocumentNode,
  DropLocation,
  LocateEvent,
} from '..'
import type { NodeInstance } from '../type/node-instance'

/**
 * Drag-sensitive area
 */
export interface Sensor<Node = DocumentNode> {
  /**
   * Whether it responds; set to false when e.g. the panel is hidden
   */
  readonly sensorAvailable: boolean

  /**
   * Patch the event
   */
  fixEvent(e: LocateEvent): LocateEvent

  /**
   * Locate and activate
   */
  locate(e: LocateEvent): DropLocation | undefined | null

  /**
   * Whether the event is inside the sensitive area
   */
  isEnter(e: LocateEvent): boolean

  /**
   * Deactivate
   */
  deactiveSensor(): void

  /**
   * Get the node instance
   */
  getNodeInstanceFromElement?: (
    e: Element | null,
  ) => NodeInstance<ComponentInstance, Node> | null
}
