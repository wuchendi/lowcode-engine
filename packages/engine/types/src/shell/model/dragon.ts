/* eslint-disable max-len */
import type { Dispose, DragNodeDataObject, DragObject } from '../type'
import type {
  DocumentNode,
  DraggedObject,
  LocateEvent as PublicLocateEvent,
} from './'

export interface Dragon<Node = DocumentNode, LocateEvent = PublicLocateEvent> {
  /**
   * is dragging or not
   */
  get dragging(): boolean

  /**
   * bind a callback function which will be called on dragging start
   * @param func
   * @returns
   */
  onDragstart(func: (e: LocateEvent) => any): Dispose

  /**
   * bind a callback function which will be called on dragging
   * @param func
   * @returns
   */
  onDrag(func: (e: LocateEvent) => any): Dispose

  /**
   * bind a callback function which will be called on dragging end
   * @param func
   * @returns
   */
  onDragend(
    func: (o: { dragObject: DraggedObject; copy?: boolean }) => any,
  ): Dispose

  /**
   * set a html element as shell to dragon as monitoring target, and
   * set boost function which is used to transform a MouseEvent to type
   * DragNodeDataObject.
   * @param shell the area to listen for dragging
   * @param boost drag transform function
   */
  from(shell: Element, boost: (e: MouseEvent) => DragNodeDataObject | null): any

  /**
   * boost your dragObject for dragging(flying)
   *
   * @param dragObject the drag object
   * @param boostEvent the event that starts the drag
   */
  boost(
    dragObject: DragObject,
    boostEvent: MouseEvent | DragEvent,
    fromRglNode?: Node,
  ): void

  /**
   * add sensor area
   */
  addSensor(sensor: any): void

  /**
   * remove sensor area
   */
  removeSensor(sensor: any): void
}
