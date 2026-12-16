import type {
  Advanced,
  ComponentConfigure,
  ConfigureSupport,
  FieldConfig,
} from './'

/**
 * Editing experience config
 */
export interface Configure {
  /**
   * Settings panel config
   */
  props?: FieldConfig[]

  /**
   * Component capability config
   */
  component?: ComponentConfigure

  /**
   * Common extension panel support config
   */
  supports?: ConfigureSupport

  /**
   * Advanced feature config
   */
  advanced?: Advanced
}
