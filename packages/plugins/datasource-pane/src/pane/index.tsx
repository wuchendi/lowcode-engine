import type { InterpretDataSourceConfig } from '@cdlab996/lowcode-protocol'
import type {
  IPublicApiEvent as Event,
  IPublicApiProject as Project,
  IPublicApiSetters as Setters,
} from '@cdlab996/lowcode-types'
import { IPublicEnumTransformStage } from '@cdlab996/lowcode-types'
import { Alert, Button } from 'antd'
import React, { PureComponent } from 'react'
import { DndProvider } from 'react-dnd'
import { HTML5Backend } from 'react-dnd-html5-backend'
import type { FallbackProps } from 'react-error-boundary'
import { ErrorBoundary } from 'react-error-boundary'
import type Logger from 'zen-logger'
import { DataSourceImport } from '../components/DataSourceImport'
import type { DataSourcePaneImportPlugin, DataSourceType } from '../types'
import { EditorContext } from '../utils/editor-context'
import { mergeTwoObjectListByKey } from '../utils/misc'
import { DataSourcePaneContext } from '../utils/panel-context'
import { correctSchema, isSchemaValid } from '../utils/schema'
import { createStateService } from '../utils/stateMachine'
import { DataSourcePane } from './DataSourcePane'

import './index.css'
import { intl } from '../locale'

export interface DataSource {
  list: InterpretDataSourceConfig[]
}

const PLUGIN_NAME = 'dataSourcePane'

export interface DataSourcePanePluginProps {
  event: Event
  project: Project
  setters: Setters | null
  importPlugins?: DataSourcePaneImportPlugin[]
  dataSourceTypes: DataSourceType[]
  logger: Logger
  onError?: (error: unknown) => void
}

export interface DataSourcePanePluginState {
  /** Whether the pane is open */
  active: boolean
  panelKey: number
  /** The document being edited */
  docId?: string
}

const BUILTIN_IMPORT_PLUGINS: DataSourcePaneImportPlugin[] = [
  {
    name: 'default',
    title: intl('SourceCode'),
    component: DataSourceImport,
  },
]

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
  }

  stateService = createStateService()

  state: DataSourcePanePluginState = {
    active: false,
    panelKey: 1,
    docId: this.props.project.currentDocument?.id,
  }

  private disposeDocument?: () => void

  constructor(props: DataSourcePanePluginProps) {
    super(props)
    // The first active event does not trigger the listener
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
  }

  componentDidMount() {
    this.stateService.start()
    this.disposeDocument = this.props.project.onChangeDocument((doc) =>
      this.setState({ docId: doc.id }),
    )
  }

  componentWillUnmount() {
    this.stateService.stop()
    this.disposeDocument?.()
  }

  /** Saves the data sources into the document being edited. */
  handleSchemaChange = (schema: DataSource) => {
    const { project } = this.props
    const doc = project.currentDocument
    const root = doc?.exportSchema(IPublicEnumTransformStage.Save)
    if (!doc || !root) return
    doc.importSchema({ ...root, dataSource: schema })
    project.simulatorHost?.renderer?.rerender()
  }

  handleReset = () => {
    this.setState(({ panelKey }) => ({ panelKey: panelKey + 1 }))
  }

  render() {
    const {
      importPlugins,
      dataSourceTypes,
      project,
      logger,
      onError,
      setters,
    } = this.props
    const { active, panelKey, docId } = this.state

    if (!active) return null

    let schema = project.currentDocument?.exportSchema(
      IPublicEnumTransformStage.Save,
    )?.dataSource as DataSource | undefined
    if (!isSchemaValid(schema)) {
      logger.warn('Found an invalid schema', schema)
      schema = correctSchema(schema)
      logger.log('Corrected the schema', schema)
    }

    return (
      <EditorContext.Provider value={{ setters }}>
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
                key={`${docId}-${panelKey}`}
                importPlugins={mergeTwoObjectListByKey(
                  BUILTIN_IMPORT_PLUGINS as unknown as Array<
                    Record<string, unknown>
                  >,
                  importPlugins as unknown as Array<Record<string, unknown>>,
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

function ErrorFallback(props: FallbackProps) {
  return (
    <Alert
      type="error"
      title={intl('RenderError')}
      description={
        props.error instanceof Error ? props.error.message : String(props.error)
      }
      action={
        <Button onClick={props.resetErrorBoundary}>
          {intl('RefreshPane')}
        </Button>
      }
    />
  )
}
