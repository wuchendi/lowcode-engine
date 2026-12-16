import type { ReactElement, ReactNode } from 'react'
import type { I18nData, TitleConfig } from './'

// eslint-disable-next-line max-len
export type TitleContent =
  string | I18nData | ReactElement | ReactNode | TitleConfig
