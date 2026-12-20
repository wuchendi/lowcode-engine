import type { ReactElement, ReactNode } from 'react'
import type { I18nData, TitleConfig } from './'

export type TitleContent =
  string | I18nData | ReactElement | ReactNode | TitleConfig
