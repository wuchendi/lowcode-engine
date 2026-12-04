import type { IPublicTypeLocationDetail } from '../type'
import type { IPublicModelLocateEvent, IPublicModelNode } from './'

export interface IPublicModelDropLocation {
  /**
   * get target of dropLocation
   */
  get target(): IPublicModelNode | null

  /**
   * get detail of dropLocation
   */
  get detail(): IPublicTypeLocationDetail

  /**
   * get event of dropLocation
   */
  get event(): IPublicModelLocateEvent

  /**
   * get a clone object of current dropLocation
   */
  clone(event: IPublicModelLocateEvent): IPublicModelDropLocation
}
