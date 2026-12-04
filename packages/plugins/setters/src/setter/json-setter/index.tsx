import { EditOutlined } from '@ant-design/icons'
import MonacoEditor from '@cdlab996/lowcode-plugin-base-monaco-editor'
import { Button, Modal } from 'antd'
import React, { PureComponent } from 'react'
import { intl as packageIntl } from '../../locale'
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

interface JsonSetterProps {
  value?: unknown
  onChange: (value: unknown) => void
  removeProp: () => void
}

/** The value as JSON text; empty when there is no value. */
function jsonOf(value: unknown) {
  return JSON.stringify(value) ?? ''
}

export default class JsonSetter extends PureComponent<JsonSetterProps> {
  static displayName = 'JsonSetter'

  private datasourceCode = ''

  state = {
    isShowDialog: false,
  }

  openDialog = () => {
    this.setState({
      isShowDialog: true,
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
      <Button onClick={this.openDialog}>{intl('BindingData')}</Button>
    ) : (
      <Button type="primary" icon={<EditOutlined />} onClick={this.openDialog}>
        {intl('EditData')}
      </Button>
    )
  }

  updateCode = (newCode: string) => {
    this.datasourceCode = newCode
  }

  onDialogOk = () => {
    const { onChange, removeProp } = this.props
    if (this.datasourceCode && this.datasourceCode != '') {
      try {
        onChange(JSON.parse(this.datasourceCode))
        this.closeDialog()
      } catch (e) {
        Modal.error({
          title: intl('FailedToSaveData'),
          okText: packageIntl('Ok'),
          centered: true,
          content: e instanceof Error ? e.message : String(e),
        })
      }
    } else {
      removeProp()
      this.closeDialog()
    }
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
    const { isShowDialog } = this.state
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
