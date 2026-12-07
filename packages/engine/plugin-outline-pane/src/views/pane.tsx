import { Spin } from 'antd'
import { PureComponent } from 'react'
import type { PaneController } from '../controllers/pane-controller'
import TreeView from './tree'
import './style.css'
import type { IPublicTypeDisposable } from '@cdlab996/lowcode-types'
import type { Tree } from '../controllers/tree'
import type { TreeMaster } from '../controllers/tree-master'
import Filter from './filter'

export class Pane extends PureComponent<
  {
    treeMaster: TreeMaster
    controller: PaneController
    hideFilter?: boolean
  },
  {
    tree: Tree | null
  }
> {
  private controller

  private simulatorRendererReadyDispose: IPublicTypeDisposable
  private changeDocumentDispose: IPublicTypeDisposable
  private removeDocumentDispose: IPublicTypeDisposable

  constructor(props: any) {
    super(props)
    const { controller, treeMaster } = props
    this.controller = controller
    this.state = {
      tree: treeMaster.currentTree,
    }
    this.simulatorRendererReadyDispose =
      this.props.treeMaster.pluginContext?.project?.onSimulatorRendererReady(
        this.changeTree,
      )
    this.changeDocumentDispose =
      this.props.treeMaster.pluginContext?.project?.onChangeDocument(
        this.changeTree,
      )
    this.removeDocumentDispose =
      this.props.treeMaster.pluginContext?.project?.onRemoveDocument(
        this.changeTree,
      )
  }

  changeTree = () => {
    this.setState({
      tree: this.props.treeMaster.currentTree,
    })
  }

  componentWillUnmount() {
    this.controller.purge()
    this.simulatorRendererReadyDispose?.()
    this.changeDocumentDispose?.()
    this.removeDocumentDispose?.()
  }

  render() {
    const tree = this.state.tree

    if (!tree) {
      return (
        <div className="lc-outline-pane">
          <p className="lc-outline-notice">
            <Spin
              style={{
                display: 'block',
                marginTop: '40px',
              }}
              description={this.props.treeMaster.pluginContext.intl(
                'Initializing',
              )}
            />
          </p>
        </div>
      )
    }

    return (
      <div className="lc-outline-pane">
        {!this.props.hideFilter && <Filter tree={tree} />}
        <div
          ref={(shell) => this.controller.mount(shell)}
          className={`lc-outline-tree-container ${this.props.hideFilter ? 'lc-hidden-outline-filter' : ''}`}
        >
          <TreeView key={tree.id} tree={tree} />
        </div>
      </div>
    )
  }
}
