import type { DataSourceOptions } from './DataSourceOptions'
import type { DataSourceResponse } from './DataSourceResponse'

export type RequestHandler<
  TOptions extends DataSourceOptions = DataSourceOptions,
  TResult extends DataSourceResponse = DataSourceResponse,
> = (options: TOptions) => Promise<TResult>
