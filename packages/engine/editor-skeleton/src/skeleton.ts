import type {
  EngineConfig,
  EventBus,
  FocusTracker,
} from '@cdlab996/lowcode-engine-core'
import {
  ConfigToken,
  EventsToken,
  FocusToken,
} from '@cdlab996/lowcode-engine-core'
import type { Container } from '@cdlab996/lowcode-shared'
import { createToken } from '@cdlab996/lowcode-shared'
import type {
  IPublicApiSkeleton,
  IPublicTypeConfigTransducer,
  IPublicTypePanelConfig,
  IPublicTypeSkeletonConfig,
  IPublicTypeWidgetBaseConfig,
} from '@cdlab996/lowcode-types'
import { isPlainObject, Logger, uniqueId } from '@cdlab996/lowcode-utils'
import { Divider } from 'antd'
import { createElement, isValidElement } from 'react'
import { Area } from './area'
import type {
  DialogDockConfig,
  DividerConfig,
  DockConfig,
  PanelDockConfig,
  WidgetConfig,
} from './types'
import {
  isDividerConfig,
  isDockConfig,
  isPanelConfig,
  isPanelDockConfig,
} from './types'
import { Dock } from './widget/dock'
import { isPanel, Panel } from './widget/panel'
import { isPanelDock, PanelDock } from './widget/panel-dock'
import type { StageConfig } from './widget/stage'
import { Stage } from './widget/stage'
import type { IWidget } from './widget/widget'
import { isWidget, Widget } from './widget/widget'
import { WidgetContainer } from './widget/widget-container'

const logger = new Logger({ level: 'warn', bizName: 'skeleton' })

export enum SkeletonEvents {
  PANEL_DOCK_ACTIVE = 'skeleton.panel-dock.active',
  PANEL_DOCK_UNACTIVE = 'skeleton.panel-dock.unactive',
  PANEL_SHOW = 'skeleton.panel.show',
  PANEL_HIDE = 'skeleton.panel.hide',
  WIDGET_SHOW = 'skeleton.widget.show',
  WIDGET_HIDE = 'skeleton.widget.hide',
  WIDGET_DISABLE = 'skeleton.widget.disable',
  WIDGET_ENABLE = 'skeleton.widget.enable',
}

export interface ISkeleton extends Skeleton {}

export const SkeletonToken = createToken<Skeleton>('skeleton')

export class Skeleton
  implements
    Omit<
      IPublicApiSkeleton,
      | 'showPanel'
      | 'hidePanel'
      | 'showWidget'
      | 'enableWidget'
      | 'hideWidget'
      | 'disableWidget'
      | 'showArea'
      | 'onShowPanel'
      | 'onHidePanel'
      | 'onShowWidget'
      | 'onHideWidget'
      | 'remove'
      | 'hideArea'
      | 'add'
      | 'getAreaItems'
      | 'onDisableWidget'
      | 'onEnableWidget'
    >
{
  private panels = new Map<string, Panel>()

  private configTransducers: IPublicTypeConfigTransducer[] = []

  private containers = new Map<string, WidgetContainer<any>>()

  readonly leftArea: Area<DockConfig | PanelDockConfig | DialogDockConfig>

  readonly topArea: Area<
    DockConfig | DividerConfig | PanelDockConfig | DialogDockConfig
  >

  readonly subTopArea: Area<
    DockConfig | DividerConfig | PanelDockConfig | DialogDockConfig
  >

  readonly toolbar: Area<
    DockConfig | DividerConfig | PanelDockConfig | DialogDockConfig
  >

  readonly leftFixedArea: Area<IPublicTypePanelConfig, Panel>

  readonly leftFloatArea: Area<IPublicTypePanelConfig, Panel>

  readonly rightArea: Area<IPublicTypePanelConfig, Panel>

  readonly mainArea: Area<WidgetConfig | IPublicTypePanelConfig, Widget | Panel>

  readonly bottomArea: Area<IPublicTypePanelConfig, Panel>

  readonly stages: Area<StageConfig, Stage>

  readonly widgets: IWidget[] = []

  readonly config: EngineConfig

  readonly events: EventBus

  readonly focusTracker: FocusTracker

  constructor(readonly services: Container) {
    this.config = services.get(ConfigToken)
    this.events = services.get(EventsToken)
    this.focusTracker = services.get(FocusToken)
    this.leftArea = new Area(
      this,
      'leftArea',
      (config) => {
        if (isWidget(config)) {
          return config
        }
        return this.createWidget(config)
      },
      false,
    )
    this.topArea = new Area(
      this,
      'topArea',
      (config) => {
        if (isWidget(config)) {
          return config
        }
        return this.createWidget(config)
      },
      false,
    )
    this.subTopArea = new Area(
      this,
      'subTopArea',
      (config) => {
        if (isWidget(config)) {
          return config
        }
        return this.createWidget(config)
      },
      false,
    )
    this.toolbar = new Area(
      this,
      'toolbar',
      (config) => {
        if (isWidget(config)) {
          return config
        }
        return this.createWidget(config)
      },
      false,
    )
    this.leftFixedArea = new Area(
      this,
      'leftFixedArea',
      (config) => {
        if (isPanel(config)) {
          return config
        }
        return this.createPanel(config)
      },
      true,
    )
    this.leftFloatArea = new Area(
      this,
      'leftFloatArea',
      (config) => {
        if (isPanel(config)) {
          return config
        }
        return this.createPanel(config)
      },
      true,
    )
    this.rightArea = new Area(
      this,
      'rightArea',
      (config) => {
        if (isPanel(config)) {
          return config
        }
        return this.createPanel(config)
      },
      false,
      true,
    )
    this.mainArea = new Area(
      this,
      'mainArea',
      (config) => {
        if (isWidget(config)) {
          return config as Widget
        }
        return this.createWidget(config) as Widget
      },
      true,
      true,
    )
    this.bottomArea = new Area(
      this,
      'bottomArea',
      (config) => {
        if (isPanel(config)) {
          return config
        }
        return this.createPanel(config)
      },
      true,
    )
    this.stages = new Area(this, 'stages', (config) => {
      if (isWidget(config)) {
        return config
      }
      return new Stage(this, config)
    })

    this.setupEvents()
  }

  /**
   * setup events
   *
   * @memberof Skeleton
   */
  setupEvents() {
    // adjust pinned status when panel shown
    this.events.on(SkeletonEvents.PANEL_SHOW, (panelName, panel) => {
      const panelNameKey = `${panelName}-pinned-status-isFloat`
      const isInFloatAreaPreferenceExists = this.config
        .getPreference()
        ?.contains(panelNameKey, 'skeleton')
      if (isInFloatAreaPreferenceExists) {
        const isInFloatAreaFromPreference = this.config
          .getPreference()
          ?.get(panelNameKey, 'skeleton')
        const isCurrentInFloatArea = panel?.isChildOfFloatArea()
        if (isInFloatAreaFromPreference !== isCurrentInFloatArea) {
          this.toggleFloatStatus(panel)
        }
      }
    })
  }

  /**
   * set isFloat status for panel
   *
   * @param {*} panel
   * @memberof Skeleton
   */
  toggleFloatStatus(panel: Panel) {
    const isFloat = panel?.parent?.name === 'leftFloatArea'
    if (isFloat) {
      this.leftFloatArea.remove(panel)
      this.leftFixedArea.add(panel)
      this.leftFixedArea.container.active(panel)
    } else {
      this.leftFixedArea.remove(panel)
      this.leftFloatArea.add(panel)
      this.leftFloatArea.container.active(panel)
    }
    this.config
      .getPreference()
      .set(`${panel.name}-pinned-status-isFloat`, !isFloat, 'skeleton')
  }

  postEvent(event: SkeletonEvents, ...args: any[]) {
    this.events.emit(event, ...args)
  }

  createWidget(config: IPublicTypeWidgetBaseConfig | IWidget) {
    if (isWidget(config)) {
      return config
    }

    config = this.parseConfig(config)
    let widget: IWidget
    if (isDockConfig(config)) {
      if (isPanelDockConfig(config)) {
        widget = new PanelDock(this, config)
      } else if (false) {
        // DialogDock
        // others...
      } else {
        widget = new Dock(this, config)
      }
    } else if (isDividerConfig(config)) {
      widget = new Widget(this, {
        ...config,
        type: 'Widget',
        // `direction: 'ver'` (the Fusion prop) or antd's `orientation`
        content: (props: { direction?: string; orientation?: string }) =>
          createElement(Divider, {
            orientation:
              props.orientation ??
              (props.direction === 'ver' ? 'vertical' : 'horizontal'),
          } as object),
      })
    } else if (isPanelConfig(config)) {
      widget = this.createPanel(config)
    } else {
      widget = new Widget(this, config as WidgetConfig)
    }
    this.widgets.push(widget)
    return widget
  }

  /** Takes a widget out of the workbench, a dock with its own panel. */
  removeWidget(widget: IWidget) {
    for (const container of this.containers.values()) {
      if (container.items.includes(widget)) container.remove(widget)
    }
    const i = this.widgets.indexOf(widget)
    if (i > -1) this.widgets.splice(i, 1)
    if (isPanel(widget) && this.getPanel(widget.name) === widget)
      this.panels.delete(widget.name)
    if (isPanelDock(widget) && widget.config.content && widget.panel)
      this.removeWidget(widget.panel)
  }

  getWidget(name: string): IWidget | undefined {
    return this.widgets.find((widget) => widget.name === name)
  }

  createPanel(config: IPublicTypePanelConfig) {
    const parsedConfig = this.parseConfig(config)
    const panel = new Panel(this, parsedConfig as IPublicTypePanelConfig)
    this.panels.set(panel.name, panel)
    logger.debug(
      `Panel created with name: ${panel.name} \nconfig:`,
      config,
      '\n current panels: ',
      this.panels,
    )
    return panel
  }

  getPanel(name: string): Panel | undefined {
    return this.panels.get(name)
  }

  getStage(name: string) {
    return this.stages.container.get(name)
  }

  createStage(config: any) {
    const stage = this.add({
      name: uniqueId('stage'),
      area: 'stages',
      ...config,
    })
    return stage?.getName?.()
  }

  createContainer(
    name: string,
    handle: (item: any) => any,
    exclusive = false,
    checkVisible: () => boolean = () => true,
    defaultSetCurrent = false,
  ) {
    const container = new WidgetContainer(
      name,
      handle,
      exclusive,
      checkVisible,
      defaultSetCurrent,
    )
    this.containers.set(name, container)
    return container
  }

  private parseConfig(config: IPublicTypeWidgetBaseConfig) {
    if (config.parsed) {
      return config
    }
    const { content, ...restConfig } = config
    if (content) {
      if (
        isPlainObject<IPublicTypePanelConfig>(content) &&
        !isValidElement(content)
      ) {
        Object.keys(content).forEach((key) => {
          if (/props$/i.test(key) && restConfig[key]) {
            restConfig[key] = {
              ...restConfig[key],
              ...content[key],
            }
          } else {
            restConfig[key] = content[key]
          }
        })
      } else {
        restConfig.content = content
      }
    }
    restConfig.pluginKey = restConfig.name
    restConfig.parsed = true
    return restConfig
  }

  registerConfigTransducer(
    transducer: IPublicTypeConfigTransducer,
    level = 100,
    id?: string,
  ) {
    transducer.level = level
    transducer.id = id
    const i = this.configTransducers.findIndex(
      (item) => item.level != null && item.level > level,
    )
    if (i < 0) {
      this.configTransducers.push(transducer)
    } else {
      this.configTransducers.splice(i, 0, transducer)
    }
    return () => {
      const index = this.configTransducers.indexOf(transducer)
      if (index > -1) this.configTransducers.splice(index, 1)
    }
  }

  getRegisteredConfigTransducers(): IPublicTypeConfigTransducer[] {
    return this.configTransducers
  }

  add(
    config: IPublicTypeSkeletonConfig,
    extraConfig?: Record<string, any>,
  ): IWidget | Widget | Panel | Stage | Dock | PanelDock | undefined {
    const registeredTransducers = this.getRegisteredConfigTransducers()

    const parsedConfig = registeredTransducers.reduce(
      (prevConfig, current) => {
        return current(prevConfig)
      },
      {
        ...this.parseConfig(config),
        ...extraConfig,
      },
    )

    let { area } = parsedConfig
    if (!area) {
      if (parsedConfig.type === 'Panel') {
        area = 'leftFloatArea'
      } else if (parsedConfig.type === 'Widget') {
        area = 'mainArea'
      } else {
        area = 'leftArea'
      }
    }
    switch (area) {
      case 'leftArea':
      case 'left':
        return this.leftArea.add(parsedConfig as PanelDockConfig)
      case 'rightArea':
      case 'right':
        return this.rightArea.add(parsedConfig as IPublicTypePanelConfig)
      case 'topArea':
      case 'top':
        return this.topArea.add(parsedConfig as PanelDockConfig)
      case 'subTopArea':
        return this.subTopArea.add(parsedConfig as PanelDockConfig)
      case 'toolbar':
        return this.toolbar.add(parsedConfig as PanelDockConfig)
      case 'mainArea':
      case 'main':
      case 'center':
      case 'centerArea':
        return this.mainArea.add(parsedConfig as IPublicTypePanelConfig)
      case 'bottomArea':
      case 'bottom':
        return this.bottomArea.add(parsedConfig as IPublicTypePanelConfig)
      case 'leftFixedArea':
        return this.leftFixedArea.add(parsedConfig as IPublicTypePanelConfig)
      case 'leftFloatArea':
        return this.leftFloatArea.add(parsedConfig as IPublicTypePanelConfig)
      case 'stages':
        return this.stages.add(parsedConfig as StageConfig)
      default:
      // do nothing
    }
  }
}
