import type {
  INode,
  Dragon as InnerDragon,
  ILocateEvent as InnerLocateEvent,
} from '@cdlab996/lowcode-designer'
import type {
  DocumentNode,
  DraggedObject,
  DragNodeDataObject,
  DragObject as PublicDragObject,
  Dragon as PublicDragon,
  LocateEvent as PublicLocateEvent,
} from '@cdlab996/lowcode-types'
import { dragonSymbol, nodeSymbol } from '../symbols'
import { DragObject } from './drag-object'
import LocateEvent from './locate-event'

export const innerDragonSymbol = Symbol('innerDragonSymbol')

export class Dragon implements PublicDragon {
  private readonly [innerDragonSymbol]: InnerDragon

  constructor(innerDragon: InnerDragon) {
    this[innerDragonSymbol] = innerDragon
  }

  get [dragonSymbol](): InnerDragon {
    return this[innerDragonSymbol]
  }

  static create(dragon: InnerDragon | null): PublicDragon | null {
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
  onDragstart(func: (e: PublicLocateEvent) => any): () => void {
    return this[dragonSymbol].onDragstart((e: InnerLocateEvent) =>
      func(LocateEvent.create(e)!),
    )
  }

  /**
   * Bind the drag event
   * @param func
   * @returns
   */
  onDrag(func: (e: PublicLocateEvent) => any): () => void {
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
    func: (o: { dragObject: DraggedObject; copy?: boolean }) => any,
  ): () => void {
    return this[dragonSymbol].onDragend(
      (o: { dragObject: DraggedObject; copy?: boolean }) => {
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
    boost: (e: MouseEvent) => DragNodeDataObject | null,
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
    dragObject: PublicDragObject,
    boostEvent: MouseEvent | DragEvent,
    fromRglNode?: DocumentNode & {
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
