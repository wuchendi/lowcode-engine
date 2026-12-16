import type { PropType } from './'

/**
 * Component prop info
 */
export interface PropConfig {
  /**
   * Prop name
   */
  name: string
  /**
   * Prop type
   */
  propType: PropType
  /**
   * Prop description
   */
  description?: string
  /**
   * Prop default value
   */
  defaultValue?: any
}
