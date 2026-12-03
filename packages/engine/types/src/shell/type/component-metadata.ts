import type {
  IPublicTypeAdvanced,
  IPublicTypeComponentSchema,
  IPublicTypeConfigure,
  IPublicTypeFieldConfig,
  IPublicTypeI18nData,
  IPublicTypeIconType,
  IPublicTypeNpmInfo,
  IPublicTypePropConfig,
  IPublicTypeProjectSchema,
  IPublicTypeSnippet,
  IPublicTypeTitleContent,
} from './'

/**
 * 组件 meta 配置
 */

export interface IPublicTypeComponentMetadata {
  /** 其他扩展协议 */
  [key: string]: any

  /**
   * 组件名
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
   * 组件标签
   */
  tags?: string[]

  /**
   * 组件描述
   */
  description?: string

  /**
   * 组件文档链接
   */
  docUrl?: string

  /**
   * 组件快照
   */
  screenshot?: string

  /**
   * 组件研发模式
   */
  devMode?: 'proCode' | 'lowCode'

  /**
   * npm 源引入完整描述对象
   */
  npm?: IPublicTypeNpmInfo

  /**
   * 组件属性信息
   */
  props?: IPublicTypePropConfig[]

  /**
   * 编辑体验增强
   */
  configure?: IPublicTypeFieldConfig[] | IPublicTypeConfigure

  /**
   * @deprecated, use advanced instead
   */
  experimental?: IPublicTypeAdvanced

  /**
   * 组件 schema；低代码组件（devMode 为 lowCode）是其项目 schema
   */
  schema?:
    | IPublicTypeComponentSchema
    | IPublicTypeProjectSchema<IPublicTypeComponentSchema>

  /**
   * 可用片段
   */
  snippets?: IPublicTypeSnippet[]

  /**
   * 一级分组
   */
  group?: string | IPublicTypeI18nData

  /**
   * 二级分组
   */
  category?: string | IPublicTypeI18nData

  /**
   * 组件优先级排序
   */
  priority?: number
}
