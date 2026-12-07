/**
 * Pane context
 */
import React from 'react'
import type { DataSourceType } from '../types'
import { createStateService } from './stateMachine'

export interface IDataSourcePaneContext {
  stateService: any
  dataSourceTypes: DataSourceType[]
}

export const DataSourcePaneContext =
  React.createContext<IDataSourcePaneContext>({
    stateService: createStateService(),
    dataSourceTypes: [],
  })
