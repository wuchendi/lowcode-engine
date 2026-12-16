import type { LocationDetail } from '../type'
import type { DocumentNode, LocateEvent } from './'

export interface DropLocation {
  /**
   * get target of dropLocation
   */
  get target(): DocumentNode | null

  /**
   * get detail of dropLocation
   */
  get detail(): LocationDetail

  /**
   * get event of dropLocation
   */
  get event(): LocateEvent

  /**
   * get a clone object of current dropLocation
   */
  clone(event: LocateEvent): DropLocation
}
