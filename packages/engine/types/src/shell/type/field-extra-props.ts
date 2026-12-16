import type { SettingField } from '../model'
import type { LiveTextEditingConfig } from './'

/**
 * extra props for field
 */
export interface FieldExtraProps {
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
  getValue?: (target: SettingField, fieldValue: any) => any

  /**
   * set value for field
   */
  setValue?: (target: SettingField, value: any) => void

  /**
   * the field conditional show, is not set always true
   * @default undefined
   */
  condition?: (target: SettingField) => boolean

  /**
   * autorun when something change
   */
  autorun?: (target: SettingField) => void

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
  liveTextEditing?: Omit<LiveTextEditingConfig, 'propTarget'>

  /**
   * onChange event
   */
  onChange?: (value: any, field: SettingField) => void
}
