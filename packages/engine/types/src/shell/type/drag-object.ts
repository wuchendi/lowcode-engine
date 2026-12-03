import type {
  IPublicTypeDragAnyObject,
  IPublicTypeDragNodeDataObject,
  IPublicTypeDragNodeObject,
} from './'

// eslint-disable-next-line max-len
export type IPublicTypeDragObject =
  | IPublicTypeDragNodeObject
  | IPublicTypeDragNodeDataObject
  | IPublicTypeDragAnyObject
