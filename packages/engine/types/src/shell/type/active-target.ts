import type { IPublicModelNode } from '../model'
import type {
  IPublicTypeComponentInstance,
  IPublicTypeLocationDetail,
} from './'

export interface IPublicTypeActiveTarget {
  node: IPublicModelNode
  detail?: IPublicTypeLocationDetail
  instance?: IPublicTypeComponentInstance
}
