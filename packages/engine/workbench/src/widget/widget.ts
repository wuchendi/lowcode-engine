import type { IPublicTypeTitleContent } from '@cdlab996/lowcode-types'
import { createContent, uniqueId } from '@cdlab996/lowcode-utils'
import type { ISkeleton } from '../skeleton'
import type { WidgetConfig } from '../types'
import { BaseWidget } from './base-widget'

export class Widget extends BaseWidget<WidgetConfig> {
  readonly title: IPublicTypeTitleContent

  constructor(skeleton: ISkeleton, config: WidgetConfig) {
    super(skeleton, config, uniqueId('widget'))
    this.title = config.props?.title || config.name
    config.props?.onInit?.call(this, this)
  }

  protected createBody() {
    const { content, contentProps } = this.config
    return createContent(content, { ...contentProps, config: this.config })
  }

  getId() {
    return this.id
  }
}
