import type {
  ComponentSchema,
  Configure,
  FieldConfig,
  I18nData,
  IconType,
  NpmInfo,
  ProjectSchema,
  PropConfig,
  Snippet,
  TitleContent,
} from './'

/**
 * Component meta config
 */

export interface ComponentMetadata {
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
  title?: TitleContent

  /**
   * svg icon for component
   */
  icon?: IconType

  /**
   * Component tags
   */
  tags?: string[]

  /**
   * Component description
   */
  description?: string | I18nData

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
  npm?: NpmInfo

  /**
   * Component props
   */
  props?: PropConfig[]

  /**
   * Editing experience enhancements
   */
  configure?: FieldConfig[] | Configure

  /**
   * Component schema; for a low-code component (devMode is lowCode) this is its project schema
   */
  schema?: ComponentSchema | ProjectSchema<ComponentSchema>

  /**
   * Available snippets
   */
  snippets?: Snippet[]

  /**
   * First-level group
   */
  group?: string | I18nData

  /**
   * Second-level group
   */
  category?: string | I18nData

  /**
   * Component sort priority
   */
  priority?: number
}
