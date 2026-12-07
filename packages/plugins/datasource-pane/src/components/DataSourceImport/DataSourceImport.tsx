/**
 * Source import plugin
 * @todo link editor types and provide detailed error messages
 */

import MonacoEditor from '@cdlab996/lowcode-plugin-base-monaco-editor'
import type { InterpretDataSourceConfig as DataSourceConfig } from '@cdlab996/lowcode-protocol'
import Ajv from 'ajv'
import _isArray from 'lodash/isArray'
import _isPlainObject from 'lodash/isPlainObject'
import type { editor } from 'monaco-editor'
import React, { PureComponent } from 'react'
import type { DataSourcePaneImportPluginComponentProps } from '../../types'

import './index.css'
import { intl } from '../../locale'

export interface DataSourceImportProps
  extends DataSourcePaneImportPluginComponentProps {
  defaultValue?: DataSourceConfig[]
}

export interface DataSourceImportState {
  code: string
  isCodeValid: boolean
}

export class DataSourceImport extends PureComponent<
  DataSourceImportProps,
  DataSourceImportState
> {
  static defaultProps = {
    defaultValue: [
      {
        type: 'fetch',
        isInit: false,
        options: {
          method: 'GET',
          isCors: true,
          timeout: 5000,
          uri: '/info',
          params: {},
          headers: {},
        },
        id: 'info',
      },
    ],
  }

  state = {
    code: '',
    isCodeValid: true,
  }

  submit = () => {
    return new Promise((resolve, reject) => {
      const { isCodeValid, code } = this.state

      if (!isCodeValid) reject(new Error(intl('InvalidImportFormat')))

      // Resolve only the data that passes schema validation
      resolve(this.deriveValue(JSON.parse(code)))
    })
  }

  private monacoRef: any

  constructor(props: DataSourceImportProps) {
    super(props)
    this.state.code = JSON.stringify(
      this.deriveValue(this.props.defaultValue),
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

  handleEditorChange = (newValue: string) => {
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

  handleEditorDidMount = (editor: any, monaco: any) => {
    this.monacoRef = editor?.editor
  }

  render() {
    const { code, isCodeValid } = this.state

    // @todo
    // formatOnType formatOnPaste
    return (
      <div className="lowcode-plugin-datasource-import-plugin-code">
        <MonacoEditor
          theme="vs"
          width={800}
          height={400}
          value={code}
          language="json"
          onChange={this.handleEditorChange}
          editorDidMount={this.handleEditorDidMount}
        />
        {!isCodeValid && <p className="error-msg">{intl('InvalidFormat')}</p>}
      </div>
    )
  }
}
