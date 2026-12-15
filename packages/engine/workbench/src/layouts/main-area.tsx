import { observer } from '@cdlab996/lowcode-shared/react'
import classNames from 'classnames'
import { Component } from 'react'
import type { Area } from '../area'

export default class MainArea extends Component<{ area: Area }> {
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
