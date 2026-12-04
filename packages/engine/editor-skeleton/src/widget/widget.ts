import type { ReactNode } from 'react'
import { createElement } from 'react'
import { makeObservable, observableRef } from '@cdlab996/lowcode-editor-core'
import { createContent, uniqueId } from '@cdlab996/lowcode-utils'
import { getEvent } from '@cdlab996/lowcode-shell'
import type { WidgetConfig } from '../types'
import type { ISkeleton } from '../skeleton'
import { WidgetView } from '../components/widget-views'
import type {
  IPublicTypeTitleContent,
  IPublicTypeWidgetBaseConfig,
} from '@cdlab996/lowcode-types'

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

  private _visible = true

  get visible(): boolean {
    return this._visible
  }

  inited = false

  private _disabled = false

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
    makeObservable<this, '_visible' | '_disabled'>(this, {
      _visible: observableRef,
      inited: observableRef,
      _disabled: observableRef,
    })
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
    if (flag === this._visible) {
      return
    }
    if (flag) {
      this._visible = true
    } else if (this.inited) {
      this._visible = false
    }
  }

  toggle() {
    this.setVisible(!this._visible)
  }

  private setDisabled(flag: boolean) {
    if (this._disabled === flag) return
    this._disabled = flag
  }

  disable() {
    this.setDisabled(true)
  }

  enable() {
    this.setDisabled(false)
  }

  get disabled(): boolean {
    return this._disabled
  }
}

export function isWidget(obj: any): obj is IWidget {
  return obj && obj.isWidget
}
