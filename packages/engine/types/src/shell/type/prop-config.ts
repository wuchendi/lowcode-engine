import type { IPublicTypePropType } from './'

/**
 * Component prop info
 */
export interface IPublicTypePropConfig {
  /**
   * Prop name
   */
  name: string
  /**
   * Prop type
   */
  propType: IPublicTypePropType
  /**
   * Prop description
   */
  description?: string
  /**
   * Prop default value
   */
  defaultValue?: any
}
