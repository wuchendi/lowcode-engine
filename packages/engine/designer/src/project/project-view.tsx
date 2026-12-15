import { engineConfig } from '@cdlab996/lowcode-engine-core'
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
  componentDidMount() {
    const { designer } = this.props
    const { project } = designer

    project.onRendererReady(() => {
      this.forceUpdate()
    })
  }
  render() {
    const { designer } = this.props
    const { project, projectSimulatorProps: simulatorProps } = designer
    const Simulator = designer.simulatorComponent || BuiltinSimulatorHostView
    const Loading = engineConfig.get('loadingComponent', BuiltinLoading)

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
