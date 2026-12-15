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
import React, {
  useCallback,
  useEffect,
  useReducer,
  useRef,
  useState,
} from 'react'
import { JsEditor, SaveIcon } from '../components'
import type { JsEditorInst } from '../components/JsEditor/JsEditor'
import type { Framework } from '../frameworks'
import { intl } from '../locale'
import { pageCode, withPageCode } from '../page-code'
import type { BlockMerge, PaneCode } from './sync'
import {
  mergePaneSchema,
  onDocumentReplaced,
  paneDocument,
  setUnsavedCode,
} from './sync'

interface CodeEditorPaneProps {
  project: IPublicApiProject
  event: IPublicApiEvent
  skeleton: IPublicApiSkeleton
  material: IPublicApiMaterial
  framework: Framework
  blocks: BlockMerge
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
  blocks,
}: CodeEditorPaneProps) => {
  const editor = useRef<JsEditorInst | null>(null)
  const [currentTab, setCurrentTab] = useState(TAB_KEY.JS)
  const [, update] = useReducer((count: number) => count + 1, 0)

  const schemaOf = (doc: IPublicModelDocumentModel) =>
    doc.exportSchema(IPublicEnumTransformStage.Render)
  const codeOf = (root: IPublicTypeRootSchema | undefined): PaneCode => ({
    js: root ? pageCode(framework, root) : '',
    css: root?.css ?? '',
  })
  const open = (doc: IPublicModelDocumentModel) => ({
    doc,
    code: paneDocument(doc, () => codeOf(schemaOf(doc))),
  })

  // The document shown
  const [initial] = useState(() =>
    project.currentDocument ? open(project.currentDocument) : null,
  )
  const current = useRef(initial)

  const doSave = useCallback(() => {
    if (!current.current) return
    const { doc, code } = current.current
    // Removed, and none opened since
    if (doc !== project.currentDocument) return
    const latest = schemaOf(doc)
    if (!latest) return
    let newSchema: IPublicTypeRootSchema
    try {
      const js = blocks.merge(
        doc.id,
        pageCode(framework, latest),
        code.edited.js,
        true,
      )
      code.give({ js })
      update()
      newSchema = mergePaneSchema(
        latest,
        (latest) => withPageCode(framework, material, latest, js),
        code.edited.css,
      )
    } catch (error) {
      message.error(`${intl('Save failed')}: ${(error as Error).message}`)
      return
    }
    doc.importSchema(newSchema)
    project.simulatorHost?.renderer?.rerender()
    code.show(codeOf(newSchema))
    update()
  }, [])

  // Show the code of the page being edited, and follow its changes made
  // outside the pane (schema imports, undo / redo) unless the pane has
  // unsaved edits: saving merges those into the latest schema. Edited code
  // gets the blocks inserted meanwhile
  useEffect(() => {
    const follow = () => {
      if (!current.current) return
      const { doc, code } = current.current
      const latest = schemaOf(doc)
      if (!code.isEdited) {
        if (latest) blocks.shown(doc.id, pageCode(framework, latest))
        code.show(codeOf(latest))
      } else if (latest) {
        const saved = pageCode(framework, latest)
        code.give({ js: blocks.merge(doc.id, saved, code.edited.js) })
      }
      update()
    }
    let unwatch: (() => void) | undefined
    const show = (doc: IPublicModelDocumentModel) => {
      unwatch?.()
      unwatch = onDocumentReplaced(doc, follow)
      current.current = open(doc)
      follow()
    }
    if (project.currentDocument) show(project.currentDocument)
    const offChangeDocument = project.onChangeDocument(show)
    // After the plugin recorded the block
    const offInsertBlock = event.on('common:codeEditor.insertBlock', follow)
    const offUnsaved = setUnsavedCode(project, () => {
      const code = current.current?.code
      return code?.isEdited ? code.edited.js : undefined
    })
    return () => {
      unwatch?.()
      offChangeDocument()
      offInsertBlock()
      offUnsaved()
    }
  }, [project])

  useEffect(() => {
    return event.on('common:codeEditor.addFunction', (data) => {
      setCurrentTab(TAB_KEY.JS)
      const doc = current.current?.doc
      setTimeout(() => {
        if (current.current?.doc === doc) editor.current?.addFunction(data)
      }, 100)
    })
  }, [event])

  // Every document has editors of its own
  const code = current.current?.code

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
                key={code?.editors}
                ref={editor}
                jsCode={code?.given.js ?? ''}
                onChange={(js) => code?.edit({ js })}
                framework={framework}
              ></JsEditor>
            ),
          },
          {
            key: TAB_KEY.CSS,
            label: 'index.css',
            children: (
              <MonacoEditor
                key={code?.editors}
                language="css"
                value={code?.given.css ?? ''}
                height="100%"
                onChange={(css) => code?.edit({ css })}
              ></MonacoEditor>
            ),
          },
        ]}
      />
    </div>
  )
}

CodeEditorPane.displayName = 'CodeEditorPane'
