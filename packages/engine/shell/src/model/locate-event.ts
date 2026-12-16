import type { ILocateEvent } from '@cdlab996/lowcode-designer'
import type {
  DraggedObject,
  LocateEvent as PublicLocateEvent,
} from '@cdlab996/lowcode-types'
import { locateEventSymbol } from '../symbols'
import { DragObject } from './drag-object'

export default class LocateEvent implements PublicLocateEvent {
  private readonly [locateEventSymbol]: ILocateEvent

  constructor(locateEvent: ILocateEvent) {
    this[locateEventSymbol] = locateEvent
  }

  static create(locateEvent: ILocateEvent): PublicLocateEvent | null {
    if (!locateEvent) {
      return null
    }
    return new LocateEvent(locateEvent)
  }

  get type(): string {
    return this[locateEventSymbol].type
  }

  get globalX(): number {
    return this[locateEventSymbol].globalX
  }

  get globalY(): number {
    return this[locateEventSymbol].globalY
  }

  get originalEvent(): MouseEvent | DragEvent {
    return this[locateEventSymbol].originalEvent
  }

  get target(): Element | null | undefined {
    return this[locateEventSymbol].target
  }

  get canvasX(): number | undefined {
    return this[locateEventSymbol].canvasX
  }

  get canvasY(): number | undefined {
    return this[locateEventSymbol].canvasY
  }

  get dragObject(): DraggedObject | null {
    return DragObject.create(this[locateEventSymbol].dragObject)
  }
}
