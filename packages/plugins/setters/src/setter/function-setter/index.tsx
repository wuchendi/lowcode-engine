import {
  DeleteOutlined,
  EditOutlined,
  SettingOutlined,
} from '@ant-design/icons'
import type { Engine } from '@cdlab996/lowcode-engine'
import { EngineContext } from '@cdlab996/lowcode-engine'
import MonacoEditor from '@cdlab996/lowcode-plugin-base-monaco-editor'
import type {
  IPublicModelSettingField,
  IPublicTypeJSFunction,
} from '@cdlab996/lowcode-types'
import { Button, Modal } from 'antd'
import React, { PureComponent } from 'react'
import './index.css'
import { intl } from '../../locale'
import functionIcon from './function.png'

const SETTER_NAME = 'function-setter'

const defaultEditorOption = {
  width: '100%',
  height: '95%',
  options: {
    readOnly: false,
    automaticLayout: true,
    folding: true, // Enable code folding by default
    lineNumbers: 'on',
    wordWrap: 'off',
    formatOnPaste: true,
    fontSize: 12,
    tabSize: 2,
    scrollBeyondLastLine: false,
    fixedOverflowWidgets: false,
    snippetSuggestions: 'top',
    minimap: {
      enabled: false,
    },
    scrollbar: {
      vertical: 'auto',
      horizontal: 'auto',
    },
  },
}

interface FunctionSetterProps {
  value?: IPublicTypeJSFunction
  field: IPublicModelSettingField
  /** Template of the new function, passed to the event bind dialog. */
  template?: string
  onChange: (value: IPublicTypeJSFunction) => void
  removeProp: () => void
}

export default class FunctionSetter extends PureComponent<FunctionSetterProps> {
  static contextType = EngineContext

  declare context: Engine

  private emitEventName = ''

  private functionCode = ''

  state = {
    isShowDialog: false,
  }

  componentDidMount() {
    this.emitEventName = `${SETTER_NAME}-${this.props.field.id}`
    this.context.event.on(
      `common:${this.emitEventName}.bindEvent`,
      this.bindEvent,
    )
  }

  bindEvent = (eventName: string, paramStr: string) => {
    this.bindEventCallback(eventName, paramStr)
  }

  componentWillUnmount() {
    this.context.event.off(
      `common:${this.emitEventName}.bindEvent`,
      this.bindEvent,
    )
  }

  bindFunction = (isEdit = false) => {
    const { field, value, template } = this.props

    let paramStr: string | null | undefined
    let functionName: string | undefined

    if (value) {
      paramStr = this.parseFunctionParam(value.value)
      functionName = this.parseFunctionName(value.value)
    }

    this.context.event.emit(
      'eventBindDialog.openDialog',
      functionName || field.name,
      this.emitEventName,
      paramStr,
      isEdit,
      functionName || field.name,
      { template },
    )
  }

  openDialog = () => {
    this.setState({
      isShowDialog: true,
    })

    this.functionCode = this.props.value?.value ?? ''
  }

  closeDialog = () => {
    this.setState({
      isShowDialog: false,
    })
  }

  removeFunctionBind = () => {
    this.props.removeProp()
  }

  parseFunctionName = (functionString: string) => {
    // The function format is fixed, so the name can be extracted by string matching
    return functionString.split('this.')[1]?.split('.')[0]
  }

  parseFunctionParam = (functionString: string) => {
    const matchList = functionString.match(/\[([\s\S]*?)\]/g)
    if (matchList?.length) {
      const paramStr = matchList[0].substring(1, matchList[0].length - 1)
      if (paramStr == '') {
        return null
      }
      return paramStr
    }
  }

  /**
   * Render the button (initial state)
   */
  renderButton = () => {
    return (
      <Button onClick={() => this.bindFunction()}>
        {intl('BindFunction')}
      </Button>
    )
  }

  updateCode = (newCode: string) => {
    this.functionCode = newCode
  }

  onDialogOk = () => {
    const { onChange } = this.props
    onChange({
      type: 'JSFunction',
      value: this.functionCode,
    })

    this.closeDialog()
  }

  focusFunctionName = (functionName: string | undefined) => {
    this.context.skeleton.showPanel('codeEditor')

    setTimeout(() => {
      this.context.event.emit('codeEditor.focusByFunction', {
        functionName,
      })
    }, 300)
  }

  /**
   * Render the bound function
   */
  renderBindFunction = () => {
    // Parse the function name
    const functionName = this.parseFunctionName(this.props.value?.value ?? '')
    return (
      <div className="function-container">
        <img className="funtion-icon" src={functionIcon} />
        <span
          className="function-name"
          onClick={() => this.focusFunctionName(functionName)}
        >
          {functionName}
        </span>
        <SettingOutlined
          className="funtion-operate-icon"
          onClick={() => this.bindFunction(true)}
        />
        <DeleteOutlined
          className="funtion-operate-icon"
          onClick={this.removeFunctionBind}
        />
      </div>
    )
  }

  /**
   * Render the edit-function button (edits the function body directly)
   */
  renderEditFunctionButton = () => {
    return (
      <div>
        <Button
          type="primary"
          icon={<EditOutlined />}
          onClick={this.openDialog}
        >
          {intl('EditFunction')}
        </Button>
      </div>
    )
  }

  bindEventCallback = (eventName: string, paramStr: string) => {
    const { onChange } = this.props

    onChange({
      type: 'JSFunction',
      value: `function(){ return this.${eventName}.apply(this,Array.prototype.slice.call(arguments).concat([${
        paramStr || ''
      }])) }`,
    })
  }

  render() {
    const { value } = this.props
    const { isShowDialog } = this.state

    let functionName: string | undefined
    if (value && value.value) {
      functionName = this.parseFunctionName(value.value)
    }

    let renderFunction: () => React.ReactNode
    if (value) {
      if (functionName) {
        renderFunction = this.renderBindFunction
      } else {
        renderFunction = this.renderEditFunctionButton
      }
    } else {
      renderFunction = this.renderButton
    }

    return (
      <div className="lc-function-setter">
        {renderFunction()}

        {value && value.value && (
          <Modal
            open={isShowDialog}
            centered
            width={548}
            destroyOnHidden
            title={intl('FunctionDialogTitle')}
            okText={intl('Ok')}
            cancelText={intl('Cancel')}
            onCancel={this.closeDialog}
            onOk={this.onDialogOk}
          >
            <div style={{ width: '500px', height: '400px' }}>
              <MonacoEditor
                value={value.value}
                {...defaultEditorOption}
                {...{ language: 'javascript' }}
                onChange={this.updateCode}
              />
            </div>
          </Modal>
        )}
      </div>
    )
  }
}
