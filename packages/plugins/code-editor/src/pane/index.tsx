import MonacoEditor from '@cdlab996/lowcode-plugin-base-monaco-editor'
import type {
  IPublicApiEvent,
  IPublicApiMaterial,
  IPublicApiProject,
  IPublicApiSkeleton,
  IPublicTypeRootSchema,
} from '@cdlab996/lowcode-types'
import { IPublicEnumTransformStage } from '@cdlab996/lowcode-types'
import { message, Tabs } from 'antd'
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { JsEditor, SaveIcon } from '../components'
import type { JsEditorInst } from '../components/JsEditor/JsEditor'
import type { Framework } from '../frameworks'
import { intl } from '../locale'
import { isString } from '../utils'

interface CodeEditorPaneProps {
  project: IPublicApiProject
  event: IPublicApiEvent
  skeleton: IPublicApiSkeleton
  material: IPublicApiMaterial
  framework: Framework
}

enum TAB_KEY {
  JS = 'js_tab',
  CSS = 'css_tab',
}

export const CodeEditorPane = ({
  project,
  material,
  event,
  framework,
}: CodeEditorPaneProps) => {
  const editor = useRef<JsEditorInst | null>(null)
  const [currentTab, setCurrentTab] = useState(TAB_KEY.JS)
  const [schema, setSchema] = useState<IPublicTypeRootSchema | null>(() => {
    return project.currentDocument
      ? (project.currentDocument.exportSchema(
          IPublicEnumTransformStage.Render,
        ) ?? null)
      : null
  })
  const jsCode = useMemo<string>(() => {
    if (!schema) return ''
    const originCode = schema.meta?.originCode
    if (isString(originCode)) {
      return originCode
    }
    return framework.initialCode(schema)
  }, [schema])
  const cssCode = useRef<string>(schema?.css ?? '')

  const doSave = useCallback(() => {
    const currentSchema = project.currentDocument
      ? project.currentDocument.exportSchema(IPublicEnumTransformStage.Render)
      : schema
    if (!currentSchema) {
      throw new Error('schema is empty')
    }
    let newSchema: IPublicTypeRootSchema
    try {
      newSchema =
        editor.current?.transformSchema(currentSchema) ?? currentSchema
    } catch (error) {
      message.error(`${intl('Save failed')}: ${(error as Error).message}`)
      return
    }
    newSchema.css = cssCode.current
    if (project.currentDocument) {
      project.currentDocument.importSchema(newSchema)
    }
    project.simulatorHost?.renderer?.rerender()
    setSchema(newSchema)
  }, [])

  // Show the code of the page being edited
  useEffect(() => {
    return project.onChangeDocument((doc) => {
      const next = doc.exportSchema(IPublicEnumTransformStage.Render) ?? null
      cssCode.current = next?.css ?? ''
      setSchema(next)
    })
  }, [project])

  useEffect(() => {
    return event.on('common:codeEditor.addFunction', (data) => {
      setCurrentTab(TAB_KEY.JS)
      setTimeout(() => editor.current?.addFunction(data), 100)
    })
  }, [event])

  return (
    <div className="code-editor-pane tw:flex tw:h-full tw:w-full tw:flex-1">
      <Tabs
        size="small"
        activeKey={currentTab}
        onChange={(key) => setCurrentTab(key as TAB_KEY)}
        tabBarExtraContent={<SaveIcon onClick={doSave}></SaveIcon>}
        items={[
          {
            key: TAB_KEY.JS,
            label: 'index.js',
            forceRender: true,
            children: (
              <JsEditor
                material={material}
                ref={editor}
                jsCode={jsCode}
                framework={framework}
              ></JsEditor>
            ),
          },
          {
            key: TAB_KEY.CSS,
            label: 'index.css',
            children: (
              <MonacoEditor
                language="css"
                value={cssCode.current}
                height="100%"
                onChange={(code) => (cssCode.current = code)}
              ></MonacoEditor>
            ),
          },
        ]}
      />
    </div>
  )
}

CodeEditorPane.displayName = 'CodeEditorPane'
