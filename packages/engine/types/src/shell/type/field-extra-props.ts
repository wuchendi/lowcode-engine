import type { IPublicModelSettingField } from '../model'
import type { IPublicTypeLiveTextEditingConfig } from './'

/**
 * extra props for field
 */
export interface IPublicTypeFieldExtraProps {
  /**
   * Whether the prop is required
   */
  isRequired?: boolean

  /**
   * default value of target prop for setter use
   */
  defaultValue?: any

  /**
   * get value for field
   */
  getValue?: (target: IPublicModelSettingField, fieldValue: any) => any

  /**
   * set value for field
   */
  setValue?: (target: IPublicModelSettingField, value: any) => void

  /**
   * the field conditional show, is not set always true
   * @default undefined
   */
  condition?: (target: IPublicModelSettingField) => boolean

  /**
   * Whether this prop skips default value handling; when it returns true the engine does not handle the default value
   * @returns boolean
   */
  ignoreDefaultValue?: (target: IPublicModelSettingField) => boolean

  /**
   * autorun when something change
   */
  autorun?: (target: IPublicModelSettingField) => void

  /**
   * default collapsed when display accordion
   */
  defaultCollapsed?: boolean

  /**
   * important field
   */
  important?: boolean

  /**
   * internal use
   */
  forceInline?: number

  /**
   * Whether variable binding is supported
   */
  supportVariable?: boolean

  /**
   * how the field is laid out in the settings pane
   */
  display?: 'accordion' | 'inline' | 'block' | 'plain' | 'popup' | 'entry'

  // @todo is this omit reasonable?
  /**
   * @todo add docs
   */
  liveTextEditing?: Omit<IPublicTypeLiveTextEditingConfig, 'propTarget'>

  /**
   * onChange event
   */
  onChange?: (value: any, field: IPublicModelSettingField) => void
}
