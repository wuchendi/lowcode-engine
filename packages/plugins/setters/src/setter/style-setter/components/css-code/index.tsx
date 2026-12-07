import MonacoEditor from '@cdlab996/lowcode-plugin-base-monaco-editor'
import type {
  IEditorInstance,
  IGeneralManacoEditorProps,
} from '@cdlab996/lowcode-plugin-base-monaco-editor/helper'
import { Button, Flex, Typography } from 'antd'
import * as React from 'react'
import { parseToCssCode, parseToStyleData } from '../../utils'
import type { StyleData } from '../../utils/types'
import { intlLocal } from './locale'

interface CodeProps {
  styleData: StyleData
  onStyleDataChange: (val: StyleData) => void
}

const cssConfig = intlLocal()

type EditorDidMount = NonNullable<IGeneralManacoEditorProps['editorDidMount']>

const defaultEditorOption = {
  readOnly: false,
  folding: true, // Enable code folding by default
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
  options: {
    // long declarations wrap: no horizontal scrollbar in the narrow pane
    wordWrap: 'on',
    lineNumbers: 'off',
    fixedOverflowWidgets: true,
    automaticLayout: true,
    glyphMargin: false,
    folding: false,
    lineDecorationsWidth: 10,
    lineNumbersMinChars: 0,
    hover: {
      enabled: false,
    },
  },
  scrollbar: {
    horizontal: 'auto',
  },
}

export default class CssCode extends React.Component<CodeProps> {
  state = {
    cssCode: parseToCssCode(this.props.styleData),
    isCanSave: true,
    height: '100px',
  }

  componentDidUpdate(prevProps: CodeProps) {
    if (prevProps.styleData !== this.props.styleData) {
      this.setState({
        cssCode: parseToCssCode(this.props.styleData),
      })
    }
  }

  styleSave = () => {
    const { cssCode } = this.state
    const { onStyleDataChange, styleData } = this.props
    const newStyleData = parseToStyleData(cssCode, styleData)
    // Check whether it is identical to the original styleData
    if (newStyleData) {
      onStyleDataChange(newStyleData)
      this.setState({
        isCanSave: true,
      })
    }
  }

  updateCode = (newCode: string) => {
    this.setState({
      cssCode: newCode,
    })
    const newStyleData = parseToStyleData(newCode)
    if (newStyleData) {
      this.setState({
        isCanSave: false,
      })
    }
  }
  // Cached height
  prevHeight = 80
  render() {
    const { cssCode, isCanSave, height } = this.state
    const handleEditorMount: EditorDidMount = (monaco, instance) => {
      // a single (not diff) editor
      const editor = instance as Extract<
        IEditorInstance,
        { onDidBlurEditorWidget: unknown }
      >
      editor.onDidBlurEditorWidget(() => {
        // Left without an edit, it saves nothing
        const shown = parseToCssCode(this.props.styleData)
        const isSame =
          JSON.stringify(parseToStyleData(this.state.cssCode)) ===
          JSON.stringify(parseToStyleData(shown))
        if (!isSame) this.styleSave()
      })
      editor.onDidChangeModelDecorations(() => {
        updateEditorHeight()
        // Throttle refreshes
        requestAnimationFrame(updateEditorHeight)
      })
      const updateEditorHeight = () => {
        const padding = 20
        const lineHeight = editor.getOption(
          monaco.editor.EditorOption.lineHeight,
        )
        const lineCount = editor.getModel()?.getLineCount() || 1
        const height = lineCount * lineHeight + padding
        if (this.prevHeight !== height) {
          this.prevHeight = height
          this.setState({ height: `${height}px` })
          editor.layout()
        }
      }
      // Fit the height on mount
      updateEditorHeight()
    }

    return (
      <div className="ext-css-code">
        <Flex
          className="ext-css-code-bar"
          justify="space-between"
          align="center"
        >
          <Typography.Text type="secondary">CSS</Typography.Text>
          <Button
            type="primary"
            onClick={this.styleSave}
            disabled={isCanSave}
            size="small"
          >
            {cssConfig.save}
          </Button>
        </Flex>
        {this.state.cssCode && (
          <MonacoEditor
            value={cssCode}
            {...defaultEditorOption}
            {...{ language: 'css' }}
            onChange={(newCode: string) => this.updateCode(newCode)}
            editorDidMount={handleEditorMount}
            height={height}
          />
        )}
      </div>
    )
  }
}
