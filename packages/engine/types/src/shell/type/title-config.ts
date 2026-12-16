import type { ReactNode } from 'react'
import type { I18nData, IconType, TipContent, TitleContent } from './'

export interface TitleProps {
  /**
   * Title content
   */
  title: TitleContent

  /**
   * className
   */
  className?: string

  /**
   * Click handler
   */
  onClick?: () => void
  match?: boolean
  keywords?: string

  /**
   * One line: a cut label shows in full in the tooltip
   */
  ellipsis?: boolean
}

/**
 * Setter title describing the props
 */
export interface TitleConfig {
  /**
   * Text label
   */
  label?: I18nData | ReactNode

  /**
   * Content shown on hover
   */
  tip?: TipContent

  /**
   * Docs link, not implemented yet
   */
  docUrl?: string

  /**
   * Icon
   */
  icon?: IconType

  /**
   * CSS class
   */
  className?: string
}
