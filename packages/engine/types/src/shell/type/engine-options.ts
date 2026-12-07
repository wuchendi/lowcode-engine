import type { DataSourceRequestHandlers as RequestHandlersMap } from '@cdlab996/lowcode-protocol'
import type { ComponentType } from 'react'

export interface IPublicTypeEngineOptions {
  /**
   * when this is true, node that configured as conditional not renderring
   * will not display in canvas.
   * @default false
   */
  enableCondition?: boolean

  /**
   * TODO: designMode cannot be mapped to the document rendering module
   *
   * Design mode; live mode shows variable values in real time. Default: 'design'
   *
   * @default 'design'
   * @experimental
   */
  designMode?: 'design' | 'live'

  /**
   * Device type. Default: 'default'
   * @default 'default'
   */
  device?: 'default' | 'mobile' | string

  /**
   * Initial deviceClassName, set on the top-level node of the canvas
   */
  deviceClassName?: string

  /**
   * Locale. Default: 'zh-CN'
   * @default 'zh-CN'
   */
  locale?: string

  /**
   * Renderer type. Default: 'react'
   */
  renderEnv?: 'react' | string

  /**
   * Device mapper that maps devices between the designer and the renderer
   */
  deviceMapper?: {
    transform: (originalDevice: string) => string
  }

  /**
   * enable strict plugin mode, default value: false
   * under strict mode, customed engineOption is not accepted.
   */
  enableStrictPluginMode?: boolean

  /**
   * Show visual feedback on the target container while dragging a component. Default: false
   */
  enableReactiveContainer?: boolean

  /**
   * Disable automatic canvas rendering; useful when assets load asynchronously in several steps. Default: false
   */
  disableAutoRender?: boolean

  /**
   * Disable the dashed-outline response while dragging, for performance. Default: false
   */
  disableDetecting?: boolean

  /**
   * Selectors whose clicks are ignored in the canvas. Default: undefined
   */
  customizeIgnoreSelectors?: (
    defaultIgnoreSelectors: string[],
    e: MouseEvent,
  ) => string[]

  /**
   * Disable the default settings panel. Default: false
   */
  disableDefaultSettingPanel?: boolean

  /**
   * Enable canvas locking. Default: false
   */
  enableCanvasLock?: boolean

  /**
   * Whether a locked container can still be configured; only applies when canvas locking is enabled. Default: false
   */
  enableLockedNodeSetting?: boolean

  /**
   * Stay on the same settings tab when the selected node changes. Default: false
   */
  stayOnTheSameSettingTab?: boolean

  /**
   * Hide the settings tabs when there is only one item. Default: false
   */
  hideSettingsTabsWhenOnlyOneItem?: boolean

  /**
   * Custom loading component
   */
  loadingComponent?: ComponentType

  /**
   * Allow variable binding for all props. Default: false
   */
  supportVariableGlobally?: boolean

  /**
   * Simulator-related URLs. Default: undefined
   */
  simulatorUrl?: string[]

  /**
   * Same shape as the renderer's appHelper
   */
  appHelper?: {
    /** Global utility functions */
    utils?: Record<string, any>

    /** Global constants */
    constants?: Record<string, any>
  }

  /**
   * Request handler map of the data source engine
   */
  requestHandlersMap?: RequestHandlersMap

  /**
   * @default true
   * Whether JSExpression only accesses context variables through this; set to false to keep supporting the legacy 'state.xxx'
   */
  thisRequiredInJSE?: boolean

  /**
   * @default false
   * In strict component-not-found mode, the renderer does not fall back to a container component
   */
  enableStrictNotFoundMode?: boolean

  /**
   * Nodes to use as the root component
   */
  focusNodeSelector?: (rootNode: Node) => Node

  /**
   * @default false
   * Enable the context menu
   */
  enableContextMenu?: boolean

  /**
   * @default false
   * Hide the designer helper layer
   */
  hideComponentAction?: boolean
}
