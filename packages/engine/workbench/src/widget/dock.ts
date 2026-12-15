import { createContent, uniqueId } from '@cdlab996/lowcode-utils'
import { createElement } from 'react'
import { DockView } from '../components/widget-views'
import type { ISkeleton } from '../skeleton'
import type { DockConfig } from '../types'
import { BaseWidget } from './base-widget'

/**
 * Extension with an icon (primary) / title (secondary)
 */
export class Dock extends BaseWidget<DockConfig> {
  constructor(skeleton: ISkeleton, config: DockConfig) {
    super(skeleton, config, uniqueId('dock'))
    config.props?.onInit?.call(this, this)
  }

  protected createBody() {
    const { props, content, contentProps } = this.config
    return content
      ? createContent(content, { ...contentProps, config: this.config })
      : createElement(DockView, props)
  }
}
