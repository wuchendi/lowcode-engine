import MonacoEditor from '@cdlab996/lowcode-plugin-base-monaco-editor'
import type { IEditorInstance } from '@cdlab996/lowcode-plugin-base-monaco-editor/helper'
import type { IPublicModelPluginContext } from '@cdlab996/lowcode-types'
import { IPublicEnumTransformStage } from '@cdlab996/lowcode-types'
import { Button, Modal, message } from 'antd'
import type { editor as monacoEditor } from 'monaco-editor'
import * as React from 'react'
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'

/** The plugin context with the intl helpers the plugin adds to it. */
export type SchemaPluginContext = IPublicModelPluginContext & {
  intl: (key: string, params?: object) => string
  intlNode: (key: string, params?: object) => any
  getLocale: () => string
}

interface PluginCodeDiffProps {
  pluginContext: SchemaPluginContext
  // Whether to show the project-level schema
  showProjectSchema: boolean
}

export default function PluginSchema({
  pluginContext,
  showProjectSchema = false,
}: PluginCodeDiffProps) {
  const { project, skeleton } = pluginContext

  const [editorSize, setEditorSize] = useState({ width: 0, height: 0 })
  const getSchemaStr = useCallback(() => {
    const stage = IPublicEnumTransformStage.Save
    const schemaToShow = showProjectSchema
      ? project.exportSchema(stage)
      : project.currentDocument?.exportSchema(stage)
    return schemaToShow ? JSON.stringify(schemaToShow, null, 2) : ''
  }, [])
  const [schemaValue, setSchemaValue] = useState(() => {
    return getSchemaStr()
  })
  const monacoEditorRef = useRef<IEditorInstance | undefined>(undefined)

  const resize = useCallback(() => {
    setEditorSize({
      width: document.documentElement.clientWidth - 60,
      // the panel title and the toolbar
      height: document.documentElement.clientHeight - 148,
    })
  }, [])

  useLayoutEffect(() => {
    const cancelListenShowPanel = skeleton.onShowPanel(
      (pluginName?: string) => {
        if (pluginName == 'LowcodePluginSchema') {
          setSchemaValue(getSchemaStr())
        }
      },
    )
    return cancelListenShowPanel
  }, [])

  useEffect(() => {
    resize()
    window.addEventListener('resize', resize)
    return () => {
      window.removeEventListener('resize', resize)
    }
  }, [resize])

  const onSave = () => {
    Modal.confirm({
      content: pluginContext.intl('Confirm Save Schema'),
      centered: true,
      onOk: () => {
        let json: any
        try {
          // a code editor (not a diff editor)
          const codeEditor = monacoEditorRef.current as
            | monacoEditor.IStandaloneCodeEditor
            | undefined
          json = JSON.parse(codeEditor?.getValue() ?? schemaValue)
        } catch (err) {
          message.error(
            pluginContext.intl('Schema Parse Error', {
              error: err instanceof Error ? err.message : String(err),
            }),
          )
          return
        }
        if (showProjectSchema) {
          project.importSchema(json)
        } else {
          project.currentDocument?.importSchema(json)
          project.simulatorHost?.renderer?.rerender()
        }
        message.success(pluginContext.intl('Schema Saved'))
        skeleton.hidePanel('LowcodePluginSchema')
      },
    })
  }

  return (
    <>
      <div
        style={{
          display: 'flex',
          justifyContent: 'flex-end',
          padding: '8px 16px',
        }}
      >
        <Button type="primary" size="small" onClick={onSave}>
          {pluginContext.intl('Save Schema')}
        </Button>
      </div>
      <MonacoEditor
        height={editorSize.height}
        language="json"
        theme="vs-light"
        value={schemaValue}
        onChange={(input) => {
          setSchemaValue(input)
        }}
        editorDidMount={(_, monacoEditor) => {
          monacoEditorRef.current = monacoEditor
          monacoEditor.addAction({
            id: 'my-unique-id',
            label: pluginContext.intl('Save Schema'),
            contextMenuGroupId: 'navigation',
            contextMenuOrder: 1.5,
            run: onSave,
          })
        }}
      />
    </>
  )
}
