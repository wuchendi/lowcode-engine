import {
  DesktopOutlined,
  MobileOutlined,
  TabletOutlined,
} from '@ant-design/icons'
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
    active: 'default',
    currentWidth: null,
  }

  // The canvas also resizes with the panes beside it and the window
  canvasObserver = new ResizeObserver(([{ target }]) => {
    if (target.clientWidth) this.setState({ currentWidth: target.clientWidth })
  })

  offs: (() => void)[] = []

  observeCanvas = () => {
    this.canvasObserver.disconnect()
    const canvas = document.querySelector('.lc-simulator-canvas')
    if (canvas) this.canvasObserver.observe(canvas)
  }

  componentDidMount() {
    const { project } = this.props.pluginContext
    this.observeCanvas()
    this.offs = [
      project.onSimulatorRendererReady(this.observeCanvas),
      project.onSimulatorHostReady((simulator) => {
        if (simulator.get('device')) {
          this.setState({
            active: simulator.get('device'),
          })
        }
      }),
    ]
  }

  componentWillUnmount() {
    this.canvasObserver.disconnect()
    for (const off of this.offs) off()
  }

  change = (device: string) => {
    const { project } = this.props.pluginContext
    const simulator = project.simulatorHost
    // Switch the canvas
    simulator?.set('device', device)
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
    const { project } = this.props.pluginContext
    const simulator = project.simulatorHost
    simulator?.set('deviceStyle', {
      canvas: {
        width: `${value}px`,
      },
    })
    this.setState({
      currentWidth: value,
    })
  }

  render() {
    const currentWidth = this.state.currentWidth || 0
    const { project } = this.props.pluginContext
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

const plugin = (ctx: IPublicModelPluginContext) => {
  const SimulatorResizePaneRef = React.createRef<SimulatorResizePane>()

  return {
    // Plugin init function, called right after the engine initializes
    init() {
      // Add a toolbar item to the engine
      ctx.skeleton.add({
        area: 'topArea',
        name: 'SimulatorResizePane',
        type: 'Widget',
        props: {
          description: intl('simulatorDescription'),
          align: 'center',
        },
        content: (
          <SimulatorResizePane
            ref={SimulatorResizePaneRef}
            pluginContext={ctx}
          />
        ),
      })
    },
  }
}

plugin.pluginName = 'SimulatorResizePane'

export default plugin
