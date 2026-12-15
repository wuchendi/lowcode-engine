import {
  CloseOutlined,
  PushpinFilled,
  PushpinOutlined,
} from '@ant-design/icons'
import { Button } from 'antd'
import { Component, Fragment } from 'react'
import type { AreaName } from '../../areas'
import type { Panel } from '../../widget/panel'

export default class PanelOperationRow extends Component<{ panel: Panel }> {
  // fix or float
  setDisplay() {
    const { panel } = this.props
    const current = panel
    if (!current) {
      return
    }

    panel.skeleton.toggleFloatStatus(panel)
  }

  render() {
    const { panel } = this.props
    const isRightArea = this.props.panel.config?.area === 'rightArea'
    if (isRightArea) {
      return null
    }
    // can be set fixed by default
    let canSetFixed = true
    if (panel?.config.props?.canSetFixed === false) {
      canSetFixed = false
    }

    const hideTitleBar = panel?.config.props?.hideTitleBar

    const areaName = panel?.parent?.name
    const area = panel.skeleton.areas[areaName as AreaName]

    return (
      <Fragment>
        {!hideTitleBar && (
          <Fragment>
            {canSetFixed && (
              // eslint-disable-next-line react/jsx-no-bind
              <Button
                type="text"
                size="small"
                className="lc-pane-icon-fix"
                onClick={this.setDisplay.bind(this)}
                icon={
                  areaName === 'leftFloatArea' ? (
                    <PushpinOutlined />
                  ) : (
                    <PushpinFilled />
                  )
                }
              />
            )}
            <Button
              type="text"
              size="small"
              className="lc-pane-icon-close"
              onClick={() => {
                area && area.setVisible(false)
              }}
              icon={<CloseOutlined />}
            />
          </Fragment>
        )}
      </Fragment>
    )
  }
}
