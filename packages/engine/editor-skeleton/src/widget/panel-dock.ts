import { findDOMNode, uniqueId } from '@cdlab996/lowcode-utils'
import { shallowRef } from '@vue/reactivity'
import type { ReactInstance, ReactNode } from 'react'
import { createElement } from 'react'
import { PanelDockView, WidgetView } from '../components/widget-views'
import type { ISkeleton } from '../skeleton'
import type { PanelDockConfig } from '../types'
import type { Panel } from './panel'
import { composeTitle } from './utils'
import type { IWidget } from './widget'

export class PanelDock implements IWidget {
  readonly isWidget = true

  readonly isPanelDock = true

  readonly id: string

  readonly name: string

  readonly align?: 'left' | 'right' | 'bottom' | 'center' | 'top' | undefined

  private inited = false

  private _body: ReactNode

  get body() {
    if (this.inited) {
      return this._body
    }
    this.inited = true
    const { props } = this.config

    this._body = createElement(PanelDockView, {
      ...props,
      dock: this,
    })

    return this._body
  }

  private _shell: ReactInstance | null = null

  get content(): ReactNode {
    return createElement(WidgetView, {
      widget: this,
      ref: (ref) => {
        this._shell = ref
      },
      key: this.id,
    })
  }

  private readonly _visible = shallowRef(true)

  get visible() {
    return this._visible.value
  }

  get actived(): boolean {
    return this.panel?.visible || false
  }

  readonly panelName: string

  private _panel?: Panel

  private readonly _disabled = shallowRef(false)

  get panel() {
    return this._panel || this.skeleton.getPanel(this.panelName)
  }

  constructor(
    readonly skeleton: ISkeleton,
    readonly config: PanelDockConfig,
  ) {
    const { content, contentProps, panelProps, name, props } = config
    this.name = name
    this.id = uniqueId(`dock:${name}$`)
    this.panelName = config.panelName || name
    this.align = props?.align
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
      this._panel = this.skeleton.add({
        type: 'Panel',
        name: this.panelName,
        props: _panelProps,
        contentProps,
        content,
        area: panelProps?.area,
      }) as Panel
    }
    if (props?.onInit) {
      props.onInit.call(this, this)
    }
  }

  getDOMNode() {
    return this._shell ? findDOMNode(this._shell) : null
  }

  setVisible(flag: boolean) {
    if (flag === this._visible.value) {
      return
    }
    if (flag) {
      this._visible.value = true
    } else if (this.inited) {
      this._visible.value = false
    }
  }

  hide() {
    this.setVisible(false)
  }

  show() {
    this.setVisible(true)
  }

  toggle() {
    this.setVisible(!this._visible.value)
  }

  private setDisabled(flag: boolean) {
    if (this._disabled.value === flag) return
    this._disabled.value = flag
  }

  disable() {
    this.setDisabled(true)
  }

  enable() {
    this.setDisabled(false)
  }

  get disabled(): boolean {
    return this._disabled.value
  }

  togglePanel() {
    this.panel?.toggle()
  }

  getName() {
    return this.name
  }

  getContent() {
    return this.content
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
