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
  IPublicTypeConfigTransducer,
  IPublicTypePanelConfig,
  IPublicTypeSkeletonConfig,
  IPublicTypeWidgetBaseConfig,
} from '@cdlab996/lowcode-types'
import { isPlainObject, Logger, uniqueId } from '@cdlab996/lowcode-utils'
import { Divider } from 'antd'
import { createElement, isValidElement } from 'react'
import { Area } from './area'
import type { AreaDefinition, AreaName } from './areas'
import { AREAS, defaultAreaName, findAreaName } from './areas'
import { SkeletonEvents } from './events'
import type { WidgetConfig } from './types'
import {
  isDividerConfig,
  isDockConfig,
  isPanelConfig,
  isPanelDockConfig,
} from './types'
import type { IWidget } from './widget/base-widget'
import { isWidget } from './widget/base-widget'
import { Dock } from './widget/dock'
import { isPanel, Panel } from './widget/panel'
import { isPanelDock, PanelDock } from './widget/panel-dock'
import type { StageConfig } from './widget/stage'
import { Stage } from './widget/stage'
import { Widget } from './widget/widget'
import { WidgetContainer } from './widget/widget-container'

const logger = new Logger({ level: 'warn', bizName: 'skeleton' })

type AreaItem = { widget: IWidget; panel: Panel; stage: Stage }

export type Areas = {
  readonly [K in AreaName]: Area<any, AreaItem[(typeof AREAS)[K]['kind']]>
}

export interface ISkeleton extends Skeleton {}

export const SkeletonToken = createToken<Skeleton>('skeleton')

export class Skeleton {
  private panels = new Map<string, Panel>()

  private configTransducers: IPublicTypeConfigTransducer[] = []

  private containers = new Map<string, WidgetContainer<any>>()

  readonly areas: Areas

  readonly widgets: IWidget[] = []

  readonly config: EngineConfig

  readonly events: EventBus

  readonly focusTracker: FocusTracker

  constructor(readonly services: Container) {
    this.config = services.get(ConfigToken)
    this.events = services.get(EventsToken)
    this.focusTracker = services.get(FocusToken)
    const create: Record<AreaDefinition['kind'], (config: any) => IWidget> = {
      widget: (config) => this.createWidget(config),
      panel: (config) => (isPanel(config) ? config : this.createPanel(config)),
      stage: (config) =>
        isWidget(config) ? config : new Stage(this, config as StageConfig),
    }
    this.areas = Object.fromEntries(
      Object.entries(AREAS).map(([name, area]: [string, AreaDefinition]) => [
        name,
        new Area(this, name, create[area.kind], area.exclusive, area.openFirst),
      ]),
    ) as unknown as Areas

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
      this.areas.leftFloatArea.remove(panel)
      this.areas.leftFixedArea.add(panel)
      this.areas.leftFixedArea.container.active(panel)
    } else {
      this.areas.leftFixedArea.remove(panel)
      this.areas.leftFloatArea.add(panel)
      this.areas.leftFloatArea.container.active(panel)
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
    return this.areas.stages.container.get(name)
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
    openFirst = false,
  ) {
    const container = new WidgetContainer(
      name,
      handle,
      exclusive,
      checkVisible,
      openFirst,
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

  add(
    config: IPublicTypeSkeletonConfig,
    extraConfig?: Record<string, any>,
  ): IWidget | Widget | Panel | Stage | Dock | PanelDock | undefined {
    const parsedConfig = this.configTransducers.reduce(
      (prevConfig, current) => {
        return current(prevConfig)
      },
      {
        ...this.parseConfig(config),
        ...extraConfig,
      },
    )

    const { type, area } = parsedConfig
    const name = area ? findAreaName(area) : defaultAreaName(type)
    return name && this.areas[name].add(parsedConfig)
  }
}
