import type { IPublicTypeI18nData } from '..'
import type { ReactNode } from 'react'
import type { IPublicTypeTipConfig } from './tip-config'

export type TipContent =
  | string
  | IPublicTypeI18nData
  | ReactNode
  | IPublicTypeTipConfig
