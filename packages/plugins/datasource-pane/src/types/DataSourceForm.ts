import type { InterpretDataSourceConfig as DataSourceConfig } from '@cdlab996/lowcode-protocol'

import type { DataSourceType } from './DataSourceType'

export interface DataSourceFormProps {
  dataSourceType: DataSourceType
  dataSource?: DataSourceConfig
  dataSourceList?: DataSourceConfig[]
  readonly?: boolean
  mode?: 'edit' | 'create'
}
