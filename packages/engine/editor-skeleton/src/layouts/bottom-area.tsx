import { observer } from '@cdlab996/lowcode-shared/react'
import classNames from 'classnames'
import { Component, Fragment } from 'react'
import type { Area } from '../area'
import type { Panel } from '../widget/panel'

export default class BottomArea extends Component<{ area: Area<any, Panel> }> {
  render() {
    const { area } = this.props
    if (area.isEmpty()) {
      return null
    }
    return (
      <div
        className={classNames('lc-bottom-area', {
          'lc-area-visible': area.visible,
        })}
      >
        <Contents area={area} />
      </div>
    )
  }
}
observer(BottomArea)

class Contents extends Component<{ area: Area<any, Panel> }> {
  render() {
    const { area } = this.props
    return (
      <Fragment>{area.container.items.map((item) => item.content)}</Fragment>
    )
  }
}
observer(Contents)
