import type {
  IDragon,
  INode,
  ILocateEvent as InnerLocateEvent,
} from '@cdlab996/lowcode-designer'
import type {
  IPublicModelDragObject,
  IPublicModelDragon,
  IPublicModelLocateEvent,
  IPublicModelNode,
  IPublicTypeDragNodeDataObject,
  IPublicTypeDragObject,
} from '@cdlab996/lowcode-types'
import { dragonSymbol, nodeSymbol } from '../symbols'
import { DragObject } from './drag-object'
import LocateEvent from './locate-event'

export const innerDragonSymbol = Symbol('innerDragonSymbol')

export class Dragon implements IPublicModelDragon {
  private readonly [innerDragonSymbol]: IDragon

  constructor(innerDragon: IDragon) {
    this[innerDragonSymbol] = innerDragon
  }

  get [dragonSymbol](): IDragon {
    return this[innerDragonSymbol]
  }

  static create(dragon: IDragon | null): IPublicModelDragon | null {
    if (!dragon) {
      return null
    }
    return new Dragon(dragon)
  }

  /**
   * is dragging or not
   */
  get dragging(): boolean {
    return this[dragonSymbol].dragging
  }

  /**
   * Bind the dragstart event
   * @param func
   * @returns
   */
  onDragstart(func: (e: IPublicModelLocateEvent) => any): () => void {
    return this[dragonSymbol].onDragstart((e: InnerLocateEvent) =>
      func(LocateEvent.create(e)!),
    )
  }

  /**
   * Bind the drag event
   * @param func
   * @returns
   */
  onDrag(func: (e: IPublicModelLocateEvent) => any): () => void {
    return this[dragonSymbol].onDrag((e: InnerLocateEvent) =>
      func(LocateEvent.create(e)!),
    )
  }

  /**
   * Bind the dragend event
   * @param func
   * @returns
   */
  onDragend(
    func: (o: { dragObject: IPublicModelDragObject; copy?: boolean }) => any,
  ): () => void {
    return this[dragonSymbol].onDragend(
      (o: { dragObject: IPublicModelDragObject; copy?: boolean }) => {
        const dragObject = DragObject.create(o.dragObject)
        const { copy } = o
        return func({ dragObject: dragObject!, copy })
      },
    )
  }

  /**
   * Set the drag-listening area shell and a custom drag transform function boost
   * @param shell the drag-listening area
   * @param boost the drag transform function
   */
  from(
    shell: Element,
    boost: (e: MouseEvent) => IPublicTypeDragNodeDataObject | null,
  ): any {
    return this[dragonSymbol].from(shell, boost)
  }

  /**
   * boost your dragObject for dragging(flying)
   *
   * @param dragObject the dragged object
   * @param boostEvent the event that starts the drag
   */
  boost(
    dragObject: IPublicTypeDragObject,
    boostEvent: MouseEvent | DragEvent,
    fromRglNode?: IPublicModelNode & {
      [nodeSymbol]: INode
    },
  ): void {
    return this[dragonSymbol].boost(
      {
        ...dragObject,
        nodes: dragObject.nodes.map((node: any) => node[nodeSymbol]),
      },
      boostEvent,
      fromRglNode?.[nodeSymbol],
    )
  }

  /**
   * Add a drop sensor
   */
  addSensor(sensor: any): void {
    return this[dragonSymbol].addSensor(sensor)
  }

  /**
   * Remove a drop sensor
   */
  removeSensor(sensor: any): void {
    return this[dragonSymbol].removeSensor(sensor)
  }
}
