import type { IEventBus } from '@cdlab996/lowcode-engine-core'
import { createModuleEventBus, getEvent } from '@cdlab996/lowcode-engine-core'
import type {
  IPublicTypeHelpTipConfig,
  IPublicTypePanelConfig,
  IPublicTypeTitleContent,
} from '@cdlab996/lowcode-types'
import { createContent, uniqueId } from '@cdlab996/lowcode-utils'
import { shallowRef } from '@vue/reactivity'
import type { ComponentType, ReactNode } from 'react'
import { createElement } from 'react'
import {
  PanelView,
  TabsPanelView,
  TitledPanelView,
} from '../components/widget-views'
import type { ISkeleton } from '../skeleton'
import type { PanelDock } from './panel-dock'
import { isPanelDock } from './panel-dock'
import { composeTitle } from './utils'
import type { IWidget } from './widget'
import type { WidgetContainer } from './widget-container'

export class Panel implements IWidget {
  readonly isWidget = true

  readonly name: string

  readonly id: string

  private readonly _inited = shallowRef(false)

  get inited() {
    return this._inited.value
  }

  private readonly _actived = shallowRef(false)

  private emitter: IEventBus = createModuleEventBus('Panel')

  get actived(): boolean {
    return this._actived.value
  }

  get visible(): boolean {
    if (!this.parent || this.parent.visible) {
      const { props } = this.config
      if (props?.condition) {
        return props.condition(this)
      }
      return this._actived.value
    }
    return false
  }

  readonly isPanel = true

  get body() {
    if (this.container) {
      return createElement(TabsPanelView, {
        container: this.container,
        shouldHideSingleTab: true,
      })
    }

    const { content, contentProps } = this.config
    return createContent(content as ComponentType<any> | ReactNode, {
      ...contentProps,
      editor: getEvent(this.skeleton.editor),
      config: this.config,
      panel: this,
      pane: this,
    })
  }

  get content(): ReactNode {
    const area = this.config?.area || this.parent?.name
    if (this.plain) {
      return createElement(PanelView, {
        panel: this,
        key: this.id,
        area,
      })
    }
    return createElement(TitledPanelView, { panel: this, key: this.id, area })
  }

  readonly title: IPublicTypeTitleContent

  readonly help?: IPublicTypeHelpTipConfig

  private plain = false

  private container?: WidgetContainer<Panel, IPublicTypePanelConfig>

  private readonly _parent = shallowRef<WidgetContainer | undefined>()

  get parent(): WidgetContainer | undefined {
    return this._parent.value
  }

  constructor(
    readonly skeleton: ISkeleton,
    readonly config: IPublicTypePanelConfig,
  ) {
    const { name, content, props = {} } = config
    const { hideTitleBar, title, icon, description, help } = props
    this.name = name
    this.id = uniqueId(`pane:${name}$`)
    this.title = composeTitle(title || name, icon, description)
    this.plain = hideTitleBar || !title
    this.help = help
    if (Array.isArray(content)) {
      this.container = this.skeleton.createContainer(
        name,
        (item) => {
          if (isPanel(item)) {
            return item
          }
          return this.skeleton.createPanel(item)
        },
        true,
        () => this.visible,
        true,
      )
      content.forEach((item) => this.add(item))
    }
    if (props.onInit) {
      props.onInit.call(this, this)
    }

    const contentWithInit = content as { onInit?: Function } | undefined
    if (typeof content !== 'string' && content && contentWithInit?.onInit) {
      contentWithInit.onInit.call(this, this)
    }
    // todo: process shortcut
  }

  setParent(parent: WidgetContainer) {
    if (parent === this.parent) {
      return
    }
    if (this.parent) {
      this.parent.remove(this)
    }
    this._parent.value = parent
  }

  add(item: Panel | IPublicTypePanelConfig) {
    return this.container?.add(item)
  }

  getPane(name: string): Panel | null {
    return this.container?.get(name) || null
  }

  remove(item: Panel | string) {
    return this.container?.remove(item)
  }

  active(item?: Panel | string | null) {
    if (item) {
      this.container?.active(item)
    } else {
      this.setActive(true)
    }
  }

  getName() {
    return this.name
  }

  getContent() {
    return this.content
  }

  /**
   * check is current panel is in float area or not
   *
   * @returns {boolean}
   * @memberof Panel
   */
  isChildOfFloatArea(): boolean {
    return this.parent?.name === 'leftFloatArea'
  }

  /**
   * check is current panel is in fixed area or not
   *
   * @returns {boolean}
   * @memberof Panel
   */
  isChildOfFixedArea(): boolean {
    return this.parent?.name === 'leftFixedArea'
  }

  setActive(flag: boolean) {
    if (flag === this._actived.value) {
      // TODO: moving into another container breaks this
      return
    }
    if (flag) {
      // Direct children of an Area need special handling for Float & Fixed group switching; nothing else does
      if (this.isChildOfFloatArea()) {
        this.skeleton.leftFixedArea.container.unactiveAll()
      } else if (this.isChildOfFixedArea()) {
        this.skeleton.leftFloatArea.container.unactiveAll()
      }
      this._actived.value = true
      this.parent?.active(this)
      if (!this.inited) {
        this._inited.value = true
      }
      this.emitter.emit('activechange', true)
    } else if (this.inited) {
      if (this.parent?.name && this.name.startsWith(this.parent.name)) {
        this._inited.value = false
      }
      this._actived.value = false
      this.parent?.unactive(this)
      this.emitter.emit('activechange', false)
    }
  }

  toggle() {
    this.setActive(!this._actived.value)
  }

  hide() {
    this.setActive(false)
  }

  disable() {}

  enable(): void {}

  show() {
    this.setActive(true)
  }

  getAssocDocks(): PanelDock[] {
    return this.skeleton.widgets.filter((item) => {
      return isPanelDock(item) && item.panelName === this.name
    }) as any
  }
}

export function isPanel(obj: any): obj is Panel {
  return obj && obj.isPanel
}
