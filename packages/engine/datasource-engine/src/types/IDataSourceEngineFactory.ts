import type { DataSourceConfig } from './DataSourceConfig'
import type { DataSourceEngineOptions } from './DataSourceEngineOptions'
import type { IDataSourceEngine } from './IDataSourceEngine'
import type { IRuntimeContext } from './IRuntimeContext'

export interface IDataSourceEngineFactory {
  create(
    dataSourceConfig: DataSourceConfig,
    runtimeContext: IRuntimeContext,
    options?: DataSourceEngineOptions,
  ): IDataSourceEngine
}
