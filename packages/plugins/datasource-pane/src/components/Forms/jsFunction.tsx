import MonacoEditor from '@cdlab996/lowcode-plugin-base-monaco-editor'
import type { JSFunction as IJSFunction } from '@cdlab996/lowcode-types'
import { connect } from '@formily/react'
import _noop from 'lodash/noop'
import React, { PureComponent } from 'react'
// import { editor } from 'monaco-editor';

export interface JSFunctionProps {
  className: string
  value: IJSFunction
  onChange?: (val: any) => void
}

export interface JSFunctionState {}

export class JSFunctionComp extends PureComponent<
  JSFunctionProps,
  JSFunctionState
> {
  static isFieldComponent = true

  static defaultProps = {
    onChange: _noop,
  }

  // private monacoRef: any = null;

  handleEditorChange = (newValue: string) => {
    this.props.onChange?.({
      type: 'JSFunction',
      value: newValue,
    })
  }

  // handleEditorDidMount = (isFullscreen: boolean, editor, monaco) => {
  //   this.monacoRef = monaco?.editor;
  // };

  render() {
    const { value, className } = this.props
    return (
      <div className={className}>
        <MonacoEditor
          theme="vs-vision"
          value={value?.value ?? ''}
          language="javascript"
          onChange={this.handleEditorChange}
          // editorDidMount={this.handleEditorDidMount}
        />
      </div>
    )
  }
}

export const JSFunction = connect(JSFunctionComp)
