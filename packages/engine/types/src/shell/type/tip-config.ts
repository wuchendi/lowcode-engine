import type { ReactNode } from 'react'
import type { IPublicTypeI18nData } from '..'

export interface IPublicTypeTipConfig {
  /**
   * className
   */
  className?: string

  /**
   * tip 的内容
   */
  children?: IPublicTypeI18nData | ReactNode
  theme?: string

  /**
   * tip 的方向
   */
  direction?: 'top' | 'bottom' | 'left' | 'right'
}
