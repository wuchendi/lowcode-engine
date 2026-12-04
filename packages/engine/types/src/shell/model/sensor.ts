import type {
  IPublicModelDropLocation,
  IPublicModelLocateEvent,
  IPublicModelNode,
  IPublicTypeComponentInstance,
} from '..'
import type { IPublicTypeNodeInstance } from '../type/node-instance'

/**
 * Drag-sensitive area
 */
export interface IPublicModelSensor<Node = IPublicModelNode> {
  /**
   * Whether it responds; set to false when e.g. the panel is hidden
   */
  readonly sensorAvailable: boolean

  /**
   * Patch the event
   */
  fixEvent(e: IPublicModelLocateEvent): IPublicModelLocateEvent

  /**
   * Locate and activate
   */
  locate(
    e: IPublicModelLocateEvent,
  ): IPublicModelDropLocation | undefined | null

  /**
   * Whether the event is inside the sensitive area
   */
  isEnter(e: IPublicModelLocateEvent): boolean

  /**
   * Deactivate
   */
  deactiveSensor(): void

  /**
   * Get the node instance
   */
  getNodeInstanceFromElement?: (
    e: Element | null,
  ) => IPublicTypeNodeInstance<IPublicTypeComponentInstance, Node> | null
}
