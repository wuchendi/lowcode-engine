import type { I18nData as I18nDataSchema } from '@cdlab996/lowcode-protocol'
import type { ReactNode } from 'react'

export interface I18nData extends I18nDataSchema {
  intl?: ReactNode
  [key: string]: any
}
