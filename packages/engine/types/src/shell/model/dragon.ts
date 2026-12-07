/* eslint-disable max-len */
import type {
  IPublicTypeDisposable,
  IPublicTypeDragNodeDataObject,
  IPublicTypeDragObject,
} from '../type'
import type {
  IPublicModelDragObject,
  IPublicModelLocateEvent,
  IPublicModelNode,
} from './'

export interface IPublicModelDragon<
  Node = IPublicModelNode,
  LocateEvent = IPublicModelLocateEvent,
> {
  /**
   * is dragging or not
   */
  get dragging(): boolean

  /**
   * bind a callback function which will be called on dragging start
   * @param func
   * @returns
   */
  onDragstart(func: (e: LocateEvent) => any): IPublicTypeDisposable

  /**
   * bind a callback function which will be called on dragging
   * @param func
   * @returns
   */
  onDrag(func: (e: LocateEvent) => any): IPublicTypeDisposable

  /**
   * bind a callback function which will be called on dragging end
   * @param func
   * @returns
   */
  onDragend(
    func: (o: { dragObject: IPublicModelDragObject; copy?: boolean }) => any,
  ): IPublicTypeDisposable

  /**
   * set a html element as shell to dragon as monitoring target, and
   * set boost function which is used to transform a MouseEvent to type
   * IPublicTypeDragNodeDataObject.
   * @param shell the area to listen for dragging
   * @param boost drag transform function
   */
  from(
    shell: Element,
    boost: (e: MouseEvent) => IPublicTypeDragNodeDataObject | null,
  ): any

  /**
   * boost your dragObject for dragging(flying)
   *
   * @param dragObject the drag object
   * @param boostEvent the event that starts the drag
   */
  boost(
    dragObject: IPublicTypeDragObject,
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
