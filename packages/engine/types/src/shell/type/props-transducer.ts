import type { TransformStage } from '../enum'
import type { DocumentNode } from '../model'
import type { PropsMap } from './'

export type PropsTransducer = (
  props: PropsMap,
  node: DocumentNode,
  ctx?: {
    stage: TransformStage
  },
) => PropsMap
