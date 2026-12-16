import type { ReactNode } from 'react'

export interface I18nData {
  type: 'i18n'
  intl?: ReactNode
  [key: string]: any
}
