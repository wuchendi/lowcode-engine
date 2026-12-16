import {
  DesktopOutlined,
  MobileOutlined,
  TabletOutlined,
} from '@ant-design/icons'
import { definePlugin } from '@cdlab996/lowcode-engine'
import type { IPublicModelPluginContext } from '@cdlab996/lowcode-types'
import { Flex, InputNumber, Segmented } from 'antd'
import React from 'react'
import { intl } from './locale'

import './simulator-select.css'

const devices = [{ key: 'default' }, { key: 'tablet' }, { key: 'phone' }]

export class SimulatorResizePane extends React.Component<{
  pluginContext: IPublicModelPluginContext
}> {
  static displayName = 'SimulatorResizePane'

  state = {
    active: this.props.pluginContext.config.get('device') ?? 'default',
    currentWidth: null,
  }

  // The canvas also resizes with the panes beside it and the window
  canvasObserver = new ResizeObserver(([{ target }]) => {
    if (target.clientWidth) this.setState({ currentWidth: target.clientWidth })
  })

  offReady?: () => void

  observeCanvas = () => {
    this.canvasObserver.disconnect()
    const canvas = document.querySelector('.lc-simulator-canvas')
    if (canvas) this.canvasObserver.observe(canvas)
  }

  componentDidMount() {
    this.observeCanvas()
    this.offReady = this.props.pluginContext.canvas.onReady(this.observeCanvas)
  }

  componentWillUnmount() {
    this.canvasObserver.disconnect()
    this.offReady?.()
  }

  change = (device: string) => {
    this.props.pluginContext.canvas.setOptions({ device })
    const canvas = document.querySelector<HTMLElement>('.lc-simulator-canvas')
    if (canvas?.style) {
      canvas.style.width = ''
    }
    this.setState({ active: device })
  }

  renderItemSVG(device: string) {
    switch (device) {
      case 'tablet':
        return <TabletOutlined />
      case 'phone':
        return <MobileOutlined />
      default:
        return <DesktopOutlined />
    }
  }

  handlePressEnter = (event: any) => {
    const value = event?.target?.value
    this.props.pluginContext.canvas.setOptions({
      deviceStyle: { canvas: { width: `${value}px` } },
    })
    this.setState({
      currentWidth: value,
    })
  }

  render() {
    const currentWidth = this.state.currentWidth || 0
    return (
      <Flex className="lp-simulator-pane" align="center" gap={12}>
        <Segmented
          value={this.state.active}
          onChange={(device) => this.change(String(device))}
          options={devices.map((item) => ({
            value: item.key,
            icon: this.renderItemSVG(item.key),
          }))}
        />
        {/* filled like the device switch beside it */}
        <InputNumber
          className="lp-simulator-width-input"
          variant="filled"
          style={{ width: 105 }}
          suffix="px"
          controls={false}
          placeholder={intl('simulatorWidthPlaceholder')}
          onPressEnter={this.handlePressEnter}
          value={currentWidth}
          onChange={(value) => {
            this.setState({
              currentWidth: value,
            })
          }}
        />
      </Flex>
    )
  }
}

export default definePlugin({
  name: 'SimulatorResizePane',
  setup(ctx) {
    ctx.workbench.add({
      type: 'widget',
      name: 'SimulatorResizePane',
      area: 'top',
      align: 'center',
      content: <SimulatorResizePane pluginContext={ctx} />,
    })
  },
})
