import type {
  IPublicTypeComponentSchema,
  IPublicTypeConfigure,
  IPublicTypeFieldConfig,
  IPublicTypeI18nData,
  IPublicTypeIconType,
  IPublicTypeNpmInfo,
  IPublicTypeProjectSchema,
  IPublicTypePropConfig,
  IPublicTypeSnippet,
  IPublicTypeTitleContent,
} from './'

/**
 * Component meta config
 */

export interface IPublicTypeComponentMetadata {
  /** Other extension fields */
  [key: string]: any

  /**
   * Component name
   */
  componentName: string

  /**
   * unique id
   */
  uri?: string

  /**
   * title or description
   */
  title?: IPublicTypeTitleContent

  /**
   * svg icon for component
   */
  icon?: IPublicTypeIconType

  /**
   * Component tags
   */
  tags?: string[]

  /**
   * Component description
   */
  description?: string | IPublicTypeI18nData

  /**
   * Component docs URL
   */
  docUrl?: string

  /**
   * Component screenshot
   */
  screenshot?: string

  /**
   * Component development mode
   */
  devMode?: 'proCode' | 'lowCode'

  /**
   * Full npm import description
   */
  npm?: IPublicTypeNpmInfo

  /**
   * Component props
   */
  props?: IPublicTypePropConfig[]

  /**
   * Editing experience enhancements
   */
  configure?: IPublicTypeFieldConfig[] | IPublicTypeConfigure

  /**
   * Component schema; for a low-code component (devMode is lowCode) this is its project schema
   */
  schema?:
    | IPublicTypeComponentSchema
    | IPublicTypeProjectSchema<IPublicTypeComponentSchema>

  /**
   * Available snippets
   */
  snippets?: IPublicTypeSnippet[]

  /**
   * First-level group
   */
  group?: string | IPublicTypeI18nData

  /**
   * Second-level group
   */
  category?: string | IPublicTypeI18nData

  /**
   * Component sort priority
   */
  priority?: number
}
