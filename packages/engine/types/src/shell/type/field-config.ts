import type {
  DynamicSetter,
  FieldExtraProps,
  SetterType,
  TitleContent,
} from './'

/**
 * Settings panel field config
 */
export interface FieldConfig extends FieldExtraProps {
  /**
   * Whether the config is a single field or a group
   */
  type?: 'field' | 'group'

  /**
   * the name of this setting field, which used in quickEditor
   */
  name?: string | number

  /**
   * the field title
   * @default sameas .name
   */
  title?: TitleContent

  /**
   * Setter config of a single field
   *
   * the field body contains when .type = 'field'
   */
  setter?: SetterType | DynamicSetter

  /**
   * the setting items which group body contains when .type = 'group'
   */
  items?: FieldConfig[]

  /**
   * extra props for field
   * Other config props (not part of the spec)
   */
  extraProps?: FieldExtraProps
}
