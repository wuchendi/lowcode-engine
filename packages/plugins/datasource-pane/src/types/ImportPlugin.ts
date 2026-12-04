import type { RuntimeDataSourceConfig as DataSourceConfig } from '@cdlab996/lowcode-datasource-types'
import type { DataSourceType } from './DataSourceType'

// 导入插件
export interface DataSourcePaneImportPlugin {
  name: string
  title: string
  component: React.ComponentType<any> | React.ReactNode
  componentProps?: DataSourcePaneImportPluginCustomProps
}

export interface DataSourcePaneImportPluginCustomProps
  extends DataSourcePaneImportPluginComponentProps {
  [customPropName: string]: any
}

export interface DataSourcePaneImportPluginComponentProps {
  dataSourceTypes: DataSourceType[]
  onImport?: (dataSourceList: DataSourceConfig[]) => void
  onCancel?: () => void
}

export type { DataSourceConfig }
