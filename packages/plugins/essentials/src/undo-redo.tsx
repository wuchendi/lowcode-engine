import { RedoOutlined, UndoOutlined } from '@ant-design/icons'
import type {
  IPublicApiProject,
  IPublicModelPluginContext,
  IPublicTypeDisposable,
} from '@cdlab996/lowcode-types'
import { Button, Space, Tooltip } from 'antd'
import React, { PureComponent } from 'react'
import { intl } from './locale'

export interface IState {
  undoEnable: boolean
  redoEnable: boolean
}

interface UndoRedoProps {
  project: IPublicApiProject
}

class UndoRedo extends PureComponent<UndoRedoProps, IState> {
  static displayName = 'LowcodeUndoRedo'

  private history: any
  private changeDocumentDispose?: IPublicTypeDisposable
  private changeStateDispose?: IPublicTypeDisposable
  constructor(props: UndoRedoProps) {
    super(props)
    this.state = {
      undoEnable: false,
      redoEnable: false,
    }
    this.init()
  }

  init = (): void => {
    this.changeDocumentDispose = this.props.project.onChangeDocument((doc) => {
      this.history = doc.history
      this.updateState(this.history?.getState() || 0)
      this.changeStateDispose?.()
      this.changeStateDispose = this.history.onChangeState(() => {
        this.updateState(this.history?.getState() || 0)
      })
    })
  }

  updateState = (state: number): void => {
    this.setState({
      undoEnable: !!(state & 1),
      redoEnable: !!(state & 2),
    })
  }

  handleUndoClick = (): void => {
    this.history.back()
  }

  handleRedoClick = (): void => {
    this.history.forward()
  }

  componentWillUnmount() {
    this.changeDocumentDispose?.()
    this.changeStateDispose?.()
  }

  render(): React.ReactNode {
    const { undoEnable, redoEnable } = this.state
    return (
      <Space.Compact className="lowcode-plugin-undo-redo">
        <Tooltip title={intl('undo')} placement="bottom">
          <Button
            icon={<UndoOutlined />}
            onClick={this.handleUndoClick}
            disabled={!undoEnable}
          />
        </Tooltip>
        <Tooltip title={intl('redo')} placement="bottom">
          <Button
            icon={<RedoOutlined />}
            onClick={this.handleRedoClick}
            disabled={!redoEnable}
          />
        </Tooltip>
      </Space.Compact>
    )
  }
}

const plugin = (ctx: IPublicModelPluginContext) => {
  return {
    // Plugin name, unique within the registry
    name: 'PluginUndoRedo',
    // Plugin dependencies (array of plugin names)
    dep: [],
    // Plugin init function, called right after the engine initializes
    init() {
      // Add a panel to the engine
      ctx.skeleton.add({
        area: 'topArea',
        type: 'Widget',
        name: 'undoRedo',
        content: UndoRedo,
        contentProps: { project: ctx.project },
        props: {
          align: 'right',
          width: 64,
        },
      })
    },
  }
}

plugin.pluginName = 'PluginUndoRedo'

export default plugin
