import type { ReactNode } from 'react'
import type { IPublicTypeI18nData } from '..'

export interface IPublicTypeTipConfig {
  /**
   * className
   */
  className?: string

  /**
   * Tip content
   */
  children?: IPublicTypeI18nData | ReactNode
  theme?: string

  /**
   * Tip direction
   */
  direction?: 'top' | 'bottom' | 'left' | 'right'
}
