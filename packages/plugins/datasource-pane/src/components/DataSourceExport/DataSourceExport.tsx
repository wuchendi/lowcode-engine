/* eslint-disable @typescript-eslint/indent */
/**
 * Source import plugin
 * @todo link editor types and provide detailed error messages
 */

import MonacoEditor from '@cdlab996/lowcode-plugin-base-monaco-editor'
import type { InterpretDataSourceConfig as DataSourceConfig } from '@cdlab996/lowcode-protocol'
import Ajv from 'ajv'
import { Button, message } from 'antd'
import _isArray from 'lodash/isArray'
import _isPlainObject from 'lodash/isPlainObject'
import type { editor } from 'monaco-editor'
import React, { PureComponent } from 'react'
import { CopyToClipboard } from 'react-copy-to-clipboard'
import { intl } from '../../locale'
import type { DataSourceType } from '../../types'
import { generateClassName } from '../../utils/misc'

// import './import-plugins/code.scss';

export interface DataSourceExportProps {
  dataSourceList: DataSourceConfig[]
  dataSourceTypes: DataSourceType[]
}

export interface DataSourceExportState {
  code: string
  isCodeValid: boolean
}

export class DataSourceExport extends PureComponent<
  DataSourceExportProps,
  DataSourceExportState
> {
  static defaultProps = {
    dataSourceList: [],
  }

  state = {
    code: '',
    isCodeValid: true,
  }

  submit = () => {
    return new Promise((resolve, reject) => {
      const { isCodeValid, code } = this.state

      if (isCodeValid) reject(new Error(intl('InvalidFormat')))
      resolve({ schema: code })
    })
  }

  private monacoRef: any

  private editor?: editor.IStandaloneCodeEditor

  constructor(props: DataSourceExportProps) {
    super(props)
    this.state.code = JSON.stringify(
      this.deriveValue(this.props.dataSourceList),
      null,
      2,
    )
    this.handleEditorDidMount = this.handleEditorDidMount.bind(this)
    this.handleEditorChange = this.handleEditorChange.bind(this)
  }

  deriveValue = (value: any) => {
    const { dataSourceTypes } = this.props

    if (!_isArray(dataSourceTypes) || dataSourceTypes.length === 0) return []

    let result = value
    if (_isPlainObject(result)) {
      // Convert an object into an array
      result = [result]
    } else if (!_isArray(result)) {
      return []
    }

    const ajv = new Ajv({ strict: false })

    return (result as DataSourceConfig[]).filter((dataSource) => {
      if (!dataSource.type) return false

      const dataSourceType = dataSourceTypes.find(
        (type) => type.type === dataSource.type,
      )

      if (!dataSourceType) return false

      // Backward compatibility
      if (dataSourceType.schema) {
        // Notify the user about data sources that failed validation
        const validate = ajv.compile(dataSourceType.schema)
        const valid = validate(dataSource)
        if (!valid) console.warn(validate.errors)
        return valid
      } else {
        // Without a user-supplied schema validator, default to true
        return true
      }
    })
  }

  handleCopy = () => {
    message.success(intl('PasteSucceeded'))
  }

  handleEditorChange = (newValue) => {
    if (this.monacoRef) {
      if (
        !this.monacoRef
          .getModelMarkers()
          .find((marker: editor.IMarker) => marker.owner === 'json')
      ) {
        this.setState({ isCodeValid: true, code: newValue })
      }
    }
  }

  handleEditorDidMount = (monaco: any, editor: any) => {
    this.monacoRef = monaco?.editor
    this.editor = editor
  }

  handleReset = () => {
    const code = JSON.stringify(
      this.deriveValue(this.props.dataSourceList),
      null,
      2,
    )
    this.editor?.setValue(code)
    this.setState({ isCodeValid: true, code })
  }

  render() {
    const { code, isCodeValid } = this.state

    // @todo
    // formatOnType formatOnPaste
    return (
      <div className={generateClassName('export')}>
        <MonacoEditor
          theme="vs"
          width={1000}
          height={300}
          value={code}
          // passed on as editor options
          {...({ wordWrap: 'on', lineNumbers: true } as object)}
          language="json"
          onChange={this.handleEditorChange}
          editorDidMount={this.handleEditorDidMount}
        />
        {!isCodeValid && <p className="error-msg">{intl('InvalidFormat')}</p>}
        <p className={generateClassName('export-btns')}>
          <CopyToClipboard text={code} onCopy={this.handleCopy}>
            <Button type="primary">{intl('CopyCodeToClipboard')}</Button>
          </CopyToClipboard>
          <Button onClick={this.handleReset}>{intl('Reset')}</Button>
        </p>
      </div>
    )
  }
}
