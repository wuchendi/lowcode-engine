import type { IDropLocation as InnerDropLocation } from '@cdlab996/lowcode-designer'
import type {
  LocateEvent,
  LocationDetail,
  DropLocation as PublicDropLocation,
} from '@cdlab996/lowcode-types'
import { dropLocationSymbol } from '../symbols'
import { Node as ShellNode } from './node'

export class DropLocation implements PublicDropLocation {
  private readonly [dropLocationSymbol]: InnerDropLocation

  constructor(dropLocation: InnerDropLocation) {
    this[dropLocationSymbol] = dropLocation
  }

  static create(
    dropLocation: InnerDropLocation | null,
  ): PublicDropLocation | null {
    if (!dropLocation) {
      return null
    }
    return new DropLocation(dropLocation)
  }

  get target() {
    return ShellNode.create(this[dropLocationSymbol].target)
  }

  get detail(): LocationDetail {
    return this[dropLocationSymbol].detail
  }

  get event(): LocateEvent {
    return this[dropLocationSymbol].event
  }

  clone(event: LocateEvent): PublicDropLocation {
    return new DropLocation(this[dropLocationSymbol].clone(event))
  }
}
