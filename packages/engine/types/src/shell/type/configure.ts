import type {
  ConfigureSupport,
  IPublicTypeAdvanced,
  IPublicTypeComponentConfigure,
  IPublicTypeFieldConfig,
} from './'

/**
 * Editing experience config
 */
export interface IPublicTypeConfigure {
  /**
   * Settings panel config
   */
  props?: IPublicTypeFieldConfig[]

  /**
   * Component capability config
   */
  component?: IPublicTypeComponentConfigure

  /**
   * Common extension panel support config
   */
  supports?: ConfigureSupport

  /**
   * Advanced feature config
   */
  advanced?: IPublicTypeAdvanced
}
