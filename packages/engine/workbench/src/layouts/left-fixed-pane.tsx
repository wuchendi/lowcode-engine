import { observer } from '@cdlab996/lowcode-shared/react'
import type { IPublicTypePanelConfig } from '@cdlab996/lowcode-types'
import classNames from 'classnames'
import { Component } from 'react'
import type { Area } from '../area'
import type { Panel } from '../widget/panel'
import { PanelSlots } from './left-pane-panels'

export default class LeftFixedPane extends Component<{
  area: Area<IPublicTypePanelConfig, Panel>
}> {
  render() {
    const { area } = this.props
    return (
      <div
        className={classNames('lc-left-fixed-pane', {
          'lc-area-visible': area.visible,
        })}
      >
        <PanelSlots panels={area.container.items} />
      </div>
    )
  }
}
observer(LeftFixedPane)
