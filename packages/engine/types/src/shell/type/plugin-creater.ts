import type { IPublicTypePluginConfig } from './'
import type { IPublicModelPluginContext } from '../model'

// eslint-disable-next-line max-len
export type IPublicTypePluginCreater = (
  ctx: IPublicModelPluginContext,
  options: any,
) => IPublicTypePluginConfig
