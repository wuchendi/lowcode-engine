import { observer } from '@cdlab996/lowcode-shared/react'
import classNames from 'classnames'
import { Component } from 'react'
import type { Area } from '../area'
import type { Panel } from '../widget/panel'
import type { Widget } from '../widget/widget'

export default class MainArea extends Component<{
  area: Area<any, Panel | Widget>
}> {
  render() {
    const { area } = this.props
    return (
      <div className={classNames('lc-main-area engine-workspacepane')}>
        {area.container.items.map((item) => item.content)}
      </div>
    )
  }
}
observer(MainArea)
