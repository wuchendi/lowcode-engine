import { Button, Message } from '@alifd/next'
import { common } from '@cdlab996/lowcode-engine'
import type {
  IPublicApiEvent as Event,
  InterpretDataSourceConfig,
  IPublicApiProject as Project,
  IPublicApiSetters as Setters,
} from '@cdlab996/lowcode-types'
import _get from 'lodash/get'
import _isEmpty from 'lodash/isEmpty'
import _isFunction from 'lodash/isFunction'
import _set from 'lodash/set'
import React, { PureComponent } from 'react'
import { DndProvider } from 'react-dnd'
import { HTML5Backend } from 'react-dnd-html5-backend'
import { ErrorBoundary } from 'react-error-boundary'
import type Logger from 'zen-logger'
import { DataSourceFilter } from '../components/DataSourceFilter'
import { DataSourceImportPluginCode } from '../components/DataSourceImportPluginCode'
import { DataSourceList } from '../components/DataSourceList'
import { DroppableDataSourceListItem } from '../components/DataSourceListItem'
import { JSFunctionComp } from '../components/Forms'
import type {
  DataSourceConfig,
  DataSourcePaneImportPlugin,
  DataSourceType,
} from '../types'
import { EditorContext } from '../utils/editor-context'
import { mergeTwoObjectListByKey } from '../utils/misc'
import { DataSourcePaneContext } from '../utils/panel-context'
import { correctSchema, isSchemaValid } from '../utils/schema'
import { createStateService } from '../utils/stateMachine'
import { DataSourcePane } from './DataSourcePane'

import './index.scss'

export interface DataSource {
  list: InterpretDataSourceConfig[]
}

export { DataSourceForm } from '../components/DataSourceForm'

const PLUGIN_NAME = 'dataSourcePane'

export interface DataSourcePanePluginProps {
  event: Event
  project: Project
  setters: Setters | null
  importPlugins?: DataSourcePaneImportPlugin[]
  dataSourceTypes: DataSourceType[]
  exportPlugins?: DataSourcePaneImportPlugin[]
  logger: Logger
  // 测试用
  defaultSchema?: DataSource | (() => DataSource)
  onSchemaChange?: (schema: DataSource) => void
  onError?: (error: Error) => void
}

export interface DataSourcePanePluginState {
  /** 面板是否打开 */
  active: boolean
  panelKey: number
}

export type { DataSourceConfig, DataSourcePaneImportPlugin, DataSourceType }

const BUILTIN_IMPORT_PLUGINS: DataSourcePaneImportPlugin[] = [
  {
    name: 'default',
    title: '源码',
    component: DataSourceImportPluginCode,
  },
]

// TODO
export function createDataSourcePane() {}

// The merged plugin lists and the schema are untyped records here
const DataSourcePaneView = DataSourcePane as unknown as React.ComponentType<any>

export default class DataSourcePanePlugin extends PureComponent<
  DataSourcePanePluginProps,
  DataSourcePanePluginState
> {
  static displayName = 'DataSourcePanePlugin'

  static defaultProps = {
    dataSourceTypes: [],
    importPlugins: [],
    exportPlugins: [],
  }

  stateService = createStateService()

  state = {
    active: false,
    panelKey: 1,
  }

  constructor(props: DataSourcePanePluginProps) {
    super(props)
    // 第一次 active 事件不会触发监听器
    this.state.active = true

    const { event } = this.props
    // @todo pluginName, to unsubscribe
    event.on('skeleton.panel-dock.active', (pluginName: string) => {
      if (pluginName === PLUGIN_NAME) {
        this.setState({ active: true })
      }
    })
    event.on('skeleton.panel-dock.unactive', (pluginName: string) => {
      if (pluginName === PLUGIN_NAME) {
        this.setState({ active: false })
      }
    })

    this.handleSchemaChange.bind(this)
  }

  componentDidMount() {
    this.stateService.start()
  }

  componentWillUnmount() {
    this.stateService.stop()
  }

  handleSchemaChange = (schema: DataSource) => {
    const { project, onSchemaChange } = this.props
    if (project) {
      const docSchema = project.exportSchema(
        common.designerCabin.TransformStage.Save,
      )
      if (!_isEmpty(docSchema)) {
        _set(docSchema, 'componentsTree[0].dataSource', schema)
        project.importSchema(docSchema)
      }
    }

    onSchemaChange?.(schema)
  }

  handleReset = () => {
    this.setState(({ panelKey }) => ({ panelKey: panelKey + 1 }))
  }

  render() {
    const {
      importPlugins,
      exportPlugins,
      dataSourceTypes,
      defaultSchema,
      project,
      logger,
      onError,
      setters,
    } = this.props
    const { active, panelKey } = this.state

    if (!active) return null

    const projectSchema =
      project.exportSchema(common.designerCabin.TransformStage.Save) ?? {}
    let schema = defaultSchema
    if (_isFunction(defaultSchema)) {
      schema = defaultSchema()
    }
    if (!schema) {
      schema = _get(projectSchema, 'componentsTree[0].dataSource')
    }
    if (!isSchemaValid(schema)) {
      logger.warn('发现不合法的 schema', schema)
      schema = correctSchema(schema)
      logger.log('进行修正', schema)
    }

    return (
      <EditorContext.Provider value={{ project, logger, setters }}>
        <DataSourcePaneContext.Provider
          value={{ stateService: this.stateService, dataSourceTypes }}
        >
          <DndProvider backend={HTML5Backend}>
            <ErrorBoundary
              onError={onError}
              FallbackComponent={ErrorFallback}
              onReset={this.handleReset}
              resetKeys={[panelKey]}
            >
              <DataSourcePaneView
                key={panelKey + 1}
                importPlugins={mergeTwoObjectListByKey(
                  BUILTIN_IMPORT_PLUGINS as unknown as Array<
                    Record<string, unknown>
                  >,
                  importPlugins as unknown as Array<Record<string, unknown>>,
                  'name',
                )}
                exportPlugins={mergeTwoObjectListByKey(
                  BUILTIN_IMPORT_PLUGINS as unknown as Array<
                    Record<string, unknown>
                  >,
                  exportPlugins as unknown as Array<Record<string, unknown>>,
                  'name',
                )}
                dataSourceTypes={dataSourceTypes}
                initialSchema={schema}
                onSchemaChange={this.handleSchemaChange}
              />
            </ErrorBoundary>
          </DndProvider>
        </DataSourcePaneContext.Provider>
      </EditorContext.Provider>
    )
  }
}

interface ErrorFallbackProps {
  error: Error
  resetErrorBoundary: () => void
}
function ErrorFallback(props: ErrorFallbackProps) {
  return (
    <Message type="error" shape="addon" title="渲染异常">
      {props.error.message}
      <Button onClick={props.resetErrorBoundary}>刷新面板</Button>
    </Message>
  )
}

export * from '../datasource-types'
export * from '../types'
export {
  createStateService,
  DataSourceFilter,
  DataSourceImportPluginCode,
  DataSourceList,
  DataSourcePane,
  DataSourcePaneContext,
  DroppableDataSourceListItem,
  JSFunctionComp,
}
