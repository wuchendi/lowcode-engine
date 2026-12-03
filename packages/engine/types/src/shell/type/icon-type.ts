import type { ComponentType, ReactElement } from 'react'
import type { IPublicTypeIconConfig } from './'

export type IPublicTypeIconType =
  | string
  | ReactElement
  | ComponentType<any>
  | IPublicTypeIconConfig
