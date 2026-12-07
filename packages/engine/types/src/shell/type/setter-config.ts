import type {
  IPublicModelSettingField,
  IPublicTypeCompositeValue,
  IPublicTypeCustomView,
  IPublicTypeTitleContent,
} from '..'
import type { IPublicTypeDynamicProps } from './dynamic-props'

/**
 * Setter config
 */
export interface IPublicTypeSetterConfig {
  // if *string* passed must be a registered Setter Name
  /**
   * Which setter to use
   */
  componentName: string | IPublicTypeCustomView

  /**
   * the props pass to Setter Component
   */
  props?: Record<string, unknown> | IPublicTypeDynamicProps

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
  initialValue?: any | ((target: IPublicModelSettingField) => any)

  defaultValue?: any

  // for MixedSetter
  /**
   * Used by MixedSetter to display the setter when switching
   */
  title?: IPublicTypeTitleContent

  // for MixedSetter check this is available
  /**
   * Used by MixedSetter to decide which one to select first
   */
  condition?: (target: IPublicModelSettingField) => boolean

  /**
   * Used by MixedSetter to declare the type when switching values
   *
   * @todo push forward in the material spec
   */
  valueType?: IPublicTypeCompositeValue[]

  // whether this is a dynamic setter, defaults to true
  isDynamic?: boolean
}
