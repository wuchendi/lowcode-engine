import { findDOMNode, uniqueId } from '@cdlab996/lowcode-utils'
import type { ReactInstance, ReactNode } from 'react'
import { createElement } from 'react'
import { PanelDockView, WidgetView } from '../components/widget-views'
import type { ISkeleton } from '../skeleton'
import type { PanelDockConfig } from '../types'
import { BaseWidget } from './base-widget'
import type { Panel } from './panel'
import { composeTitle } from './utils'

/** A dock that opens a panel: its own, or the one named `panelName`. */
export class PanelDock extends BaseWidget<PanelDockConfig> {
  readonly isPanelDock = true

  readonly panelName: string

  private readonly _panel?: Panel

  private _shell: ReactInstance | null = null

  constructor(skeleton: ISkeleton, config: PanelDockConfig) {
    const { content, contentProps, panelProps, name, props } = config
    super(skeleton, config, uniqueId(`dock:${name}$`))
    this.panelName = config.panelName || name
    if (content) {
      const _panelProps = { ...panelProps }
      if (_panelProps.title == null && props) {
        _panelProps.title = composeTitle(
          props.title,
          undefined,
          props.description,
          true,
          true,
        )
      }
      this._panel = skeleton.add({
        type: 'Panel',
        name: this.panelName,
        props: _panelProps,
        contentProps,
        content,
        area: panelProps?.area,
      }) as Panel
    }
    props?.onInit?.call(this, this)
  }

  protected createBody() {
    return createElement(PanelDockView, { ...this.config.props, dock: this })
  }

  get content(): ReactNode {
    return createElement(WidgetView, {
      widget: this,
      ref: (ref) => {
        this._shell = ref
      },
      key: this.id,
    })
  }

  get panel(): Panel | undefined {
    return this._panel || this.skeleton.getPanel(this.panelName)
  }

  get actived(): boolean {
    return this.panel?.visible || false
  }

  getDOMNode() {
    return this._shell ? findDOMNode(this._shell) : null
  }

  togglePanel() {
    this.panel?.toggle()
  }

  hidePanel() {
    this.panel?.setActive(false)
  }

  showPanel() {
    this.panel?.setActive(true)
  }
}

export function isPanelDock(obj: any): obj is PanelDock {
  return obj && obj.isPanelDock
}
