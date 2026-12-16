import type { ReactNode } from 'react'
import type { I18nData } from '..'

export interface TipConfig {
  /**
   * className
   */
  className?: string

  /**
   * Tip content
   */
  children?: I18nData | ReactNode
  theme?: string

  /**
   * Tip direction
   */
  direction?: 'top' | 'bottom' | 'left' | 'right'
}
