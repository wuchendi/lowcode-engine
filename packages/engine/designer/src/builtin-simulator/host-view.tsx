import { observer } from '@cdlab996/lowcode-shared/react'
import { Component } from 'react'
import type { Project } from '../project'
import { BemTools } from './bem-tools'
import type { BuiltinSimulatorProps } from './host'
import { BuiltinSimulatorHost } from './host'
import './host.css'

/*
  Simulator: replaceable part constrained by a protocol; the container holding the canvas. Used to center or position the Canvas when its size changes
  Canvas(DeviceShell): device shell simulated by a background image; device preset styles set its width, height and the CanvasViewport position
  CanvasViewport: in page layout scenarios its width and height cannot overflow the Canvas area
  Content(Shell): content wrapper, sized tightly to CanvasViewport, no border, no margin
  BemTools: auxiliary overlay, initially at 0,0 relative to Content, tight to Canvas; its relative position follows the Content scroll position
*/

type SimulatorHostProps = BuiltinSimulatorProps & {
  project: Project
  onMount?: (host: BuiltinSimulatorHost) => void
}

export class BuiltinSimulatorHostView extends Component<SimulatorHostProps> {
  readonly host: BuiltinSimulatorHost

  constructor(props: any) {
    super(props)
    const { project, onMount, designer } = this.props
    this.host =
      (project.simulator as BuiltinSimulatorHost) ||
      new BuiltinSimulatorHost(project, designer)
    this.host.setProps(this.props)
    onMount?.(this.host)
  }

  shouldComponentUpdate(nextProps: BuiltinSimulatorProps) {
    this.host.setProps(nextProps)
    return false
  }

  render() {
    return (
      <div className="lc-simulator">
        {/* progressing.visible ? <PreLoaderView /> : null */}
        <Canvas host={this.host} />
      </div>
    )
  }
}

class Canvas extends Component<{ host: BuiltinSimulatorHost }> {
  render() {
    const sim = this.props.host
    let className = 'lc-simulator-canvas'
    const { canvas = {}, viewport = {} } = sim.deviceStyle || {}
    if (sim.deviceClassName) {
      className += ` ${sim.deviceClassName}`
    } else if (sim.device) {
      className += ` lc-simulator-device-${sim.device}`
    }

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

class Content extends Component<{ host: BuiltinSimulatorHost }> {
  state = {
    disabledEvents: false,
  }

  private dispose?: () => void

  componentDidMount() {
    const editor = this.props.host.designer.editor
    const onEnableEvents = (type: boolean) => {
      this.setState({
        disabledEvents: type,
      })
    }

    editor.eventBus.on(
      'designer.builtinSimulator.disabledEvents',
      onEnableEvents,
    )

    this.dispose = () => {
      editor.removeListener(
        'designer.builtinSimulator.disabledEvents',
        onEnableEvents,
      )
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
            sim.mountContentFrame(frame)
          }}
        />
      </div>
    )
  }
}
observer(Content)
