import type { ReactNode } from 'react'
import type {
  IPublicTypeI18nData,
  IPublicTypeIconType,
  IPublicTypeTitleContent,
  TipContent,
} from './'

export interface IPublicTypeTitleProps {
  /**
   * Title content
   */
  title: IPublicTypeTitleContent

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
export interface IPublicTypeTitleConfig {
  /**
   * Text label
   */
  label?: IPublicTypeI18nData | ReactNode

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
  icon?: IPublicTypeIconType

  /**
   * CSS class
   */
  className?: string
}
