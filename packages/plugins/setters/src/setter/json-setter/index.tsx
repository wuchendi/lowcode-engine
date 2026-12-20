import { EditOutlined } from '@ant-design/icons'
import { defineSetter } from '@cdlab996/lowcode-engine'
import MonacoEditor from '@cdlab996/lowcode-plugin-base-monaco-editor'
import { isJSExpression } from '@cdlab996/lowcode-protocol'
import type { SetterProps } from '@cdlab996/lowcode-types'
import { Alert, Button, Modal } from 'antd'
import React, { PureComponent } from 'react'
import { formatJson } from '../../utils'
import { intl } from './locale'

const defaultEditorOption = {
  width: '100%',
  height: '400px',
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
  throttle: 0,
  scrollbar: {
    vertical: 'auto',
    horizontal: 'auto',
  },
}

type JsonSetterProps = Pick<SetterProps, 'field' | 'value' | 'onChange'>

/** The value as JSON text; empty when there is no value. */
function jsonOf(value: unknown) {
  return JSON.stringify(value) ?? ''
}

interface JsonSetterState {
  isShowDialog: boolean
  /** Why the text is not valid JSON. */
  error?: string
}

export class JsonEditor extends PureComponent<
  JsonSetterProps,
  JsonSetterState
> {
  private datasourceCode = ''

  state: JsonSetterState = {
    isShowDialog: false,
  }

  openDialog = () => {
    this.setState({
      isShowDialog: true,
      error: undefined,
    })

    this.datasourceCode = jsonOf(this.props.value)
  }

  closeDialog = () => {
    this.setState({
      isShowDialog: false,
    })
  }

  /**
   * Render the button
   */
  renderButton = (value: string) => {
    return !value ? (
      <Button className="lc-setter-json-edit" onClick={this.openDialog}>
        {intl('BindingData')}
      </Button>
    ) : (
      <Button
        className="lc-setter-json-edit"
        type="primary"
        icon={<EditOutlined />}
        onClick={this.openDialog}
      >
        {intl('EditData')}
      </Button>
    )
  }

  updateCode = (newCode: string) => {
    this.datasourceCode = newCode
  }

  onDialogOk = () => {
    const { field, value, onChange } = this.props
    let edited: unknown
    if (this.datasourceCode) {
      try {
        edited = JSON.parse(this.datasourceCode)
      } catch (e) {
        this.setState({ error: e instanceof Error ? e.message : String(e) })
        return
      }
    }
    if (jsonOf(edited) === jsonOf(value)) {
      // shown, not edited
    } else if (isJSExpression(value)) {
      // `onChange` would only change the literal (`mock`) of the expression
      field.setValue(edited as never)
    } else {
      onChange(edited)
    }
    this.closeDialog()
  }

  /**
   * Render the edit button (edits the content directly)
   */
  renderEditFunctionButton = () => {
    return (
      <div>
        <Button
          type="primary"
          icon={<EditOutlined />}
          onClick={this.openDialog}
        >
          {intl('EditData')}
        </Button>
      </div>
    )
  }

  render() {
    const value = jsonOf(this.props.value)
    const { isShowDialog, error } = this.state
    return (
      <div>
        {this.renderButton(value)}
        {
          <Modal
            open={isShowDialog}
            centered
            width={548}
            destroyOnHidden
            title={intl('EditData')}
            okText={intl('Confirm')}
            cancelText={intl('Cancel')}
            onCancel={this.closeDialog}
            onOk={this.onDialogOk}
          >
            {error ? (
              <Alert
                type="error"
                title={intl('FailedToSaveData')}
                description={error}
              />
            ) : null}
            <div style={{ width: '500px', height: '400px' }}>
              <MonacoEditor
                value={formatJson(value)}
                {...defaultEditorOption}
                {...{ language: 'json' }}
                onChange={this.updateCode}
              />
            </div>
          </Modal>
        }
      </div>
    )
  }
}

export default defineSetter({
  name: 'JsonSetter',
  title: { type: 'i18n', 'zh-CN': 'JSON', 'en-US': 'JSON' },
  // Any value of a schema is JSON
  valueTypes: [
    'array',
    'object',
    'string',
    'number',
    'boolean',
    'i18n',
    'JSExpression',
    'JSFunction',
    'JSSlot',
  ],
  component: (props: SetterProps) => <JsonEditor {...props} />,
})
