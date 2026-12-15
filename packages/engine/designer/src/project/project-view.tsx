import { observer } from '@cdlab996/lowcode-shared/react'
import { Spin } from 'antd'
import { Component } from 'react'
import { BuiltinSimulatorHostView } from '../builtin-simulator'
import type { Designer } from '../designer'
import './project.css'

export class BuiltinLoading extends Component {
  render() {
    return (
      <div id="engine-loading-wrapper">
        <Spin size="large" />
      </div>
    )
  }
}

export class ProjectView extends Component<{ designer: Designer }> {
  private dispose?: () => void

  componentDidMount() {
    const { designer } = this.props
    const { project } = designer

    this.dispose = project.onRendererReady(() => {
      this.forceUpdate()
    })
  }

  componentWillUnmount() {
    this.dispose?.()
  }

  render() {
    const { designer } = this.props
    const { project, projectSimulatorProps: simulatorProps } = designer
    const Simulator = designer.simulatorComponent || BuiltinSimulatorHostView
    const Loading = designer.config.get('loadingComponent', BuiltinLoading)

    return (
      <div className="lc-project">
        <div className="lc-simulator-shell">
          {!project?.simulator?.renderer && <Loading />}
          <Simulator {...simulatorProps} />
        </div>
      </div>
    )
  }
}
observer(ProjectView)
