import type { CompositeValue, CustomView, SettingField, TitleContent } from '..'
import type { DynamicProps } from './dynamic-props'

/**
 * Setter config
 */
export interface SetterConfig {
  // if *string* passed must be a registered Setter Name
  /**
   * Which setter to use
   */
  componentName: string | CustomView

  /**
   * the props pass to Setter Component
   */
  props?: Record<string, unknown> | DynamicProps

  /**
   * Required?
   *
   * ArraySetter has a quick preview that allows editing without opening the panel
   */
  isRequired?: boolean

  /**
   * Initial value of the setter
   *
   * @todo initialValue and defaultValue may need to be mutually exclusive
   */
  initialValue?: any | ((target: SettingField) => any)

  defaultValue?: any

  // for MixedSetter
  /**
   * Used by MixedSetter to display the setter when switching
   */
  title?: TitleContent

  // for MixedSetter check this is available
  /**
   * Used by MixedSetter to decide which one to select first
   */
  condition?: (target: SettingField) => boolean

  /**
   * Used by MixedSetter to declare the type when switching values
   *
   * @todo push forward in the material spec
   */
  valueType?: CompositeValue[]

  // whether this is a dynamic setter, defaults to true
  isDynamic?: boolean
}
