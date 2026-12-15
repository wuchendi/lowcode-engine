import { getEvent } from '@cdlab996/lowcode-engine-core'
import type {
  IPublicTypeTitleContent,
  IPublicTypeWidgetBaseConfig,
} from '@cdlab996/lowcode-types'
import { createContent, uniqueId } from '@cdlab996/lowcode-utils'
import { shallowRef } from '@vue/reactivity'
import type { ReactNode } from 'react'
import { createElement } from 'react'
import { WidgetView } from '../components/widget-views'
import type { ISkeleton } from '../skeleton'
import type { WidgetConfig } from '../types'

export interface IWidget {
  readonly name: string
  readonly content: ReactNode
  readonly align?: string
  readonly isWidget: true
  readonly visible: boolean
  readonly disabled?: boolean
  readonly body: ReactNode
  readonly skeleton: ISkeleton
  readonly config: IPublicTypeWidgetBaseConfig

  getName(): string
  getContent(): any
  show(): void
  hide(): void
  toggle(): void
  enable?(): void
  disable?(): void
}

export class Widget implements IWidget {
  readonly isWidget = true

  readonly id = uniqueId('widget')

  readonly name: string

  readonly align?: string

  private readonly _visible = shallowRef(true)

  get visible(): boolean {
    return this._visible.value
  }

  inited = false

  private readonly _disabled = shallowRef(false)

  private _body: ReactNode

  get body() {
    if (this.inited) {
      return this._body
    }
    this.inited = true
    const { content, contentProps } = this.config
    this._body = createContent(content, {
      ...contentProps,
      config: this.config,
      editor: getEvent(this.skeleton.editor),
    })
    return this._body
  }

  get content(): ReactNode {
    return createElement(WidgetView, {
      widget: this,
      key: this.id,
    })
  }

  readonly title: IPublicTypeTitleContent

  constructor(
    readonly skeleton: ISkeleton,
    readonly config: WidgetConfig,
  ) {
    const { props = {}, name } = config
    this.name = name
    this.align = props.align
    this.title = props.title || name
    if (props.onInit) {
      props.onInit.call(this, this)
    }
  }

  getId() {
    return this.id
  }

  getName() {
    return this.name
  }

  getContent() {
    return this.content
  }

  hide() {
    this.setVisible(false)
  }

  show() {
    this.setVisible(true)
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
}

export function isWidget(obj: any): obj is IWidget {
  return obj && obj.isWidget
}
