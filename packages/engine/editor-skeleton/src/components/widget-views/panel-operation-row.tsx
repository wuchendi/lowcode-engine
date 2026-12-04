import { Component, Fragment } from 'react'
import { Button } from 'antd'
import { action, makeObservable } from '@cdlab996/lowcode-editor-core'
import {
  CloseOutlined,
  PushpinFilled,
  PushpinOutlined,
} from '@ant-design/icons'
import type { Panel } from '../../widget/panel'

export default class PanelOperationRow extends Component<{ panel: Panel }> {
  constructor(props) {
    super(props)
    makeObservable(this, {
      setDisplay: action,
    })
  }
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
    const area = panel.skeleton[areaName!]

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
