import type { IPublicEnumTransformStage } from '../enum'
import type { IPublicModelNode } from '../model'
import type { IPublicTypePropsMap } from './'

export type IPublicTypePropsTransducer = (
  props: IPublicTypePropsMap,
  node: IPublicModelNode,
  ctx?: {
    stage: IPublicEnumTransformStage
  },
) => IPublicTypePropsMap
