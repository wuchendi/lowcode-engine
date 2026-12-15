import { getEvent } from '@cdlab996/lowcode-engine-core'
import { createContent, uniqueId } from '@cdlab996/lowcode-utils'
import { shallowRef } from '@vue/reactivity'
import type { ReactNode } from 'react'
import { createElement } from 'react'
import { DockView, WidgetView } from '../components/widget-views'
import type { ISkeleton } from '../skeleton'
import type { DockConfig } from '../types'
import type { IWidget } from './widget'

/**
 * Extension with an icon (primary) / title (secondary)
 */
export class Dock implements IWidget {
  readonly isWidget = true

  readonly id = uniqueId('dock')

  readonly name: string

  readonly align?: string

  private readonly _visible = shallowRef(true)

  get visible(): boolean {
    return this._visible.value
  }

  private readonly _disabled = shallowRef(false)

  get content(): ReactNode {
    return createElement(WidgetView, {
      widget: this,
      key: this.id,
    })
  }

  private inited = false

  private _body: ReactNode

  get body() {
    if (this.inited) {
      return this._body
    }

    const { props, content, contentProps } = this.config

    if (content) {
      this._body = createContent(content, {
        ...contentProps,
        config: this.config,
        editor: getEvent(this.skeleton.editor),
      })
    } else {
      this._body = createElement(DockView, props)
    }
    this.inited = true

    return this._body
  }

  constructor(
    readonly skeleton: ISkeleton,
    readonly config: DockConfig,
  ) {
    const { props = {}, name } = config
    this.name = name
    this.align = props.align
    if (props.onInit) {
      props.onInit.call(this, this)
    }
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

  getContent() {
    return this.content
  }

  getName() {
    return this.name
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
}
