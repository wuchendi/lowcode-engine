import type {
  IPublicTypeDynamicSetter,
  IPublicTypeFieldExtraProps,
  IPublicTypeSetterType,
  IPublicTypeTitleContent,
} from './'

/**
 * Settings panel field config
 */
export interface IPublicTypeFieldConfig extends IPublicTypeFieldExtraProps {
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
  title?: IPublicTypeTitleContent

  /**
   * Setter config of a single field
   *
   * the field body contains when .type = 'field'
   */
  setter?: IPublicTypeSetterType | IPublicTypeDynamicSetter

  /**
   * the setting items which group body contains when .type = 'group'
   */
  items?: IPublicTypeFieldConfig[]

  /**
   * extra props for field
   * Other config props (not part of the spec)
   */
  extraProps?: IPublicTypeFieldExtraProps
}
