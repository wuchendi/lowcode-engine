import { Component, Fragment } from 'react'
import classNames from 'classnames'
import { observer } from '@cdlab996/lowcode-editor-core'
import type { Area } from '../area'
import type { Panel } from '../widget/panel'
import type { IPublicTypePanelConfig } from '@cdlab996/lowcode-types'

export default class LeftFixedPane extends Component<{
  area: Area<IPublicTypePanelConfig, Panel>
}> {
  componentDidUpdate() {
    // FIXME: dirty fix, need deep think
    this.props.area.skeleton.editor.get('designer')?.touchOffsetObserver()
  }

  render() {
    const { area } = this.props
    const width = area.current?.config.props?.width
    const style = width
      ? {
          width,
        }
      : undefined

    return (
      <div
        className={classNames('lc-left-fixed-pane', {
          'lc-area-visible': area.visible,
        })}
        style={style}
      >
        <Contents area={area} />
      </div>
    )
  }
}
observer(LeftFixedPane)

class Contents extends Component<{
  area: Area<IPublicTypePanelConfig, Panel>
}> {
  render() {
    const { area } = this.props
    return (
      <Fragment>{area.container.items.map((panel) => panel.content)}</Fragment>
    )
  }
}
observer(Contents)
