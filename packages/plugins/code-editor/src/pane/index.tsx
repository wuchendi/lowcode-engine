import MonacoEditor from '@cdlab996/lowcode-plugin-base-monaco-editor'
import type {
  IPublicApiEvent,
  IPublicApiMaterial,
  IPublicApiProject,
  IPublicApiSkeleton,
  IPublicModelDocumentModel,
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
import { mergePaneSchema, onDocumentReplaced } from './sync'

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

  // What the pane shows, to tell whether it has unsaved edits
  const shown = useRef({ js: jsCode, css: schema?.css ?? '' })
  shown.current = { js: jsCode, css: schema?.css ?? '' }

  const doSave = useCallback(() => {
    const doc = project.currentDocument
    const latest = doc?.exportSchema(IPublicEnumTransformStage.Render)
    if (!doc || !latest) return
    let newSchema: IPublicTypeRootSchema
    try {
      newSchema = mergePaneSchema(
        latest,
        (latest) => editor.current?.transformSchema(latest),
        cssCode.current,
      )
    } catch (error) {
      message.error(`${intl('Save failed')}: ${(error as Error).message}`)
      return
    }
    doc.importSchema(newSchema)
    project.simulatorHost?.renderer?.rerender()
    setSchema(newSchema)
  }, [])

  // Show the code of the page being edited, and follow its changes made
  // outside the pane (schema imports, undo / redo) unless the pane has
  // unsaved edits: saving merges those into the latest schema
  useEffect(() => {
    const show = (next: IPublicTypeRootSchema | null) => {
      cssCode.current = next?.css ?? ''
      setSchema(next)
    }
    const watch = (doc: IPublicModelDocumentModel | null) =>
      doc
        ? onDocumentReplaced(doc, () => {
            const edited =
              (editor.current?.code.current ?? shown.current.js) !==
                shown.current.js || cssCode.current !== shown.current.css
            if (!edited) {
              show(doc.exportSchema(IPublicEnumTransformStage.Render) ?? null)
            }
          })
        : undefined
    let unwatch = watch(project.currentDocument)
    const offChangeDocument = project.onChangeDocument((doc) => {
      unwatch?.()
      unwatch = watch(doc)
      show(doc.exportSchema(IPublicEnumTransformStage.Render) ?? null)
    })
    return () => {
      unwatch?.()
      offChangeDocument()
    }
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
