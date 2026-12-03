import type { RuntimeDataSourceConfig as DataSourceConfig } from '@cdlab996/lowcode-datasource-types'

import type { DataSourceType } from './DataSourceType'

export interface DataSourceFormProps {
  dataSourceType: DataSourceType
  dataSource?: DataSourceConfig
  dataSourceList?: DataSourceConfig[]
  readonly?: boolean
  mode?: 'edit' | 'create'
}

export enum DataSourceFormMode {
  EDIT = 'edit',
  CREATE = 'create',
  VIEW = 'view',
}
