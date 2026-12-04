import type { IPublicModelPluginContext } from '../model'
import type { IPublicTypePluginConfig } from './'

// eslint-disable-next-line max-len
export type IPublicTypePluginCreater = (
  ctx: IPublicModelPluginContext,
  options: any,
) => IPublicTypePluginConfig
