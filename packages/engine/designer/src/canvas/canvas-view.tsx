import { observer } from '@cdlab996/lowcode-shared/react'
import { Component } from 'react'
import type { Project } from '../project'
import { BemTools } from './bem-tools'
import { CanvasController } from './controller'
import type { CanvasProps } from './options'
import './canvas.css'

/*
  Simulator: replaceable part constrained by a protocol; the container holding the canvas. Used to center or position the Canvas when its size changes
  Canvas(DeviceShell): device shell simulated by a background image; device preset styles set its width, height and the CanvasViewport position
  CanvasViewport: in page layout scenarios its width and height cannot overflow the Canvas area
  Content(Shell): content wrapper, sized tightly to CanvasViewport, no border, no margin
  BemTools: auxiliary overlay, initially at 0,0 relative to Content, tight to Canvas; its relative position follows the Content scroll position
*/

type SimulatorHostProps = CanvasProps & {
  project: Project
  onMount?: (host: CanvasController) => void
}

export class CanvasView extends Component<SimulatorHostProps> {
  readonly host: CanvasController

  constructor(props: any) {
    super(props)
    const { project, onMount, designer } = this.props
    this.host =
      (project.simulator as CanvasController) ||
      new CanvasController(project, designer)
    this.host.setProps(this.props)
    onMount?.(this.host)
  }

  shouldComponentUpdate(nextProps: CanvasProps) {
    this.host.setProps(nextProps)
    return false
  }

  render() {
    return (
      <div className="lc-simulator">
        <Canvas host={this.host} />
      </div>
    )
  }
}

class Canvas extends Component<{ host: CanvasController }> {
  render() {
    const sim = this.props.host
    const { device, deviceClassName, deviceStyle } = sim.options
    const { canvas = {}, viewport = {} } = deviceStyle || {}
    const className = `lc-simulator-canvas ${deviceClassName || `lc-simulator-device-${device}`}`

    return (
      <div className={className} style={canvas}>
        <div
          ref={(elmt) => sim.mountViewport(elmt)}
          className="lc-simulator-canvas-viewport"
          style={viewport}
        >
          <BemTools host={sim} />
          <Content host={sim} />
        </div>
      </div>
    )
  }
}
observer(Canvas)

class Content extends Component<{ host: CanvasController }> {
  state = {
    disabledEvents: false,
  }

  private dispose?: () => void

  componentDidMount() {
    const events = this.props.host.designer.events
    const onEnableEvents = (type: boolean) => {
      this.setState({
        disabledEvents: type,
      })
    }

    events.on('designer.builtinSimulator.disabledEvents', onEnableEvents)

    this.dispose = () => {
      events.off('designer.builtinSimulator.disabledEvents', onEnableEvents)
    }
  }

  componentWillUnmount() {
    this.dispose?.()
  }

  render() {
    const sim = this.props.host
    const { disabledEvents } = this.state
    const { viewport, designer } = sim
    const frameStyle: any = {
      transform: `scale(${viewport.scale})`,
      height: viewport.contentHeight,
      width: viewport.contentWidth,
    }
    if (disabledEvents) {
      frameStyle.pointerEvents = 'none'
    }

    const { viewName } = designer

    return (
      <div className="lc-simulator-content">
        <iframe
          key={sim.frameKey}
          name={`${viewName}-SimulatorRenderer`}
          className="lc-simulator-content-frame"
          style={frameStyle}
          ref={(frame) => {
            sim.mountContentFrame(frame).catch(console.error)
          }}
        />
      </div>
    )
  }
}
observer(Content)
