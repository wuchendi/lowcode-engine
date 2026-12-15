import type { IPublicTypeWidgetBaseConfig } from '@cdlab996/lowcode-types'
import { shallowRef } from '@vue/reactivity'
import type { ReactNode } from 'react'
import { createElement } from 'react'
import { WidgetView } from '../components/widget-views'
import type { ISkeleton } from '../skeleton'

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

export function isWidget(obj: any): obj is IWidget {
  return obj && obj.isWidget
}

/** The state a widget, a dock and a panel dock share. */
export abstract class BaseWidget<
  C extends IPublicTypeWidgetBaseConfig = IPublicTypeWidgetBaseConfig,
> implements IWidget
{
  readonly isWidget = true

  readonly name: string

  readonly align?: string

  private readonly _visible = shallowRef(true)

  private readonly _disabled = shallowRef(false)

  private rendered = false

  private _body: ReactNode

  constructor(
    readonly skeleton: ISkeleton,
    readonly config: C,
    readonly id: string,
  ) {
    this.name = config.name
    this.align = config.props?.align
  }

  protected abstract createBody(): ReactNode

  /** Made once, when it is first rendered */
  get body(): ReactNode {
    if (!this.rendered) {
      this.rendered = true
      this._body = this.createBody()
    }
    return this._body
  }

  get content(): ReactNode {
    return createElement(WidgetView, { widget: this, key: this.id })
  }

  get visible(): boolean {
    return this._visible.value
  }

  get disabled(): boolean {
    return this._disabled.value
  }

  getName() {
    return this.name
  }

  getContent() {
    return this.content
  }

  /** Hiding has no effect before the first render. */
  setVisible(flag: boolean) {
    if (flag || this.rendered) this._visible.value = flag
  }

  show() {
    this.setVisible(true)
  }

  hide() {
    this.setVisible(false)
  }

  toggle() {
    this.setVisible(!this.visible)
  }

  enable() {
    this._disabled.value = false
  }

  disable() {
    this._disabled.value = true
  }
}
