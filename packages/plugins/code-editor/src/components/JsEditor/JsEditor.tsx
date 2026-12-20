import MonacoEditor from '@cdlab996/lowcode-plugin-base-monaco-editor'
import type {
  IEditorInstance,
  Monaco,
} from '@cdlab996/lowcode-plugin-base-monaco-editor/helper'
import { isFunction } from '@cdlab996/lowcode-protocol'
import type { editor as Editor } from 'monaco-editor'
import type { MutableRefObject } from 'react'
import React, {
  forwardRef,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react'
import type { Framework } from '../../frameworks'

export interface JsEditorProps {
  jsCode: string
  onChange(code: string): void
  /** The framework of the page code. */
  framework: Framework
}

export interface JsEditorInst {
  monaco: MutableRefObject<Monaco>
  /** Puts the cursor at a function, once the editor is there. */
  focusByFunctionName(name: string): void
}

const JsEditor = forwardRef<JsEditorInst, JsEditorProps>((props, ref) => {
  const monacoRef = useRef<Monaco | undefined>(undefined)
  const editorRef = useRef<Editor.ICodeEditor | undefined>(undefined)
  // The function to go to when the editor is there
  const waitingRef = useRef<string | undefined>(undefined)

  const [instance] = useState<JsEditorInst>(() => ({
    monaco: monacoRef as MutableRefObject<Monaco>,
    focusByFunctionName(name: string) {
      const { current: monacoEditor } = editorRef
      if (!monacoEditor) {
        waitingRef.current = name
        return
      }
      const model = monacoEditor.getModel()
      const matchedResult =
        model &&
        'findMatches' in model &&
        model.findMatches(
          `^\\s*(?:async\\s+)?(?:function\\s+)?${name}\\s*\\([\\s\\S]*\\)[\\s\\S]*\\{`,
          false,
          true,
          false,
          null,
          false,
        )?.[0]
      if (matchedResult) {
        setTimeout(() => {
          monacoEditor.revealLineInCenter(matchedResult.range.startLineNumber)
          monacoEditor.setPosition({
            column: matchedResult.range.endColumn,
            lineNumber: matchedResult.range.endLineNumber,
          })
          monacoEditor.focus()
        }, 100)
      }
    },
  }))

  useEffect(() => {
    if (isFunction(ref)) {
      ref(instance)
    } else if (ref) {
      ref.current = instance
    }
  }, [])

  const initEditor = useCallback((monaco: Monaco, editor: IEditorInstance) => {
    editorRef.current = editor as Editor.ICodeEditor
    monacoRef.current = monaco
    if (waitingRef.current) {
      instance.focusByFunctionName(waitingRef.current)
      waitingRef.current = undefined
    }

    monaco.typescript.typescriptDefaults.setDiagnosticsOptions({
      noSemanticValidation: false,
      noSyntaxValidation: false,
      noSuggestionDiagnostics: true,
    })

    monaco.typescript.typescriptDefaults.setCompilerOptions({
      target: monaco.typescript.ScriptTarget.ESNext,
      allowNonTsExtensions: true,
      moduleResolution: monaco.typescript.ModuleResolutionKind.NodeJs,
      module: monaco.typescript.ModuleKind.ESNext,
      noEmit: true,
      esModuleInterop: true,
      jsx: monaco.typescript.JsxEmit.Preserve,
      allowJs: true,
      typeRoots: ['node_modules/@types'],
    })

    // Declarations are registered as models: in the designer page extra libs
    // (`addExtraLib`) do not reach the TypeScript worker, models always do
    void props.framework.loadTypes().then((libs) => {
      for (const lib of libs) {
        const uri = monaco.Uri.parse(lib.path)
        if (!monaco.editor.getModel(uri)) {
          monaco.editor.createModel(lib.content, 'typescript', uri)
        }
      }
    })
  }, [])

  return (
    <MonacoEditor
      language="typescript"
      value={props.jsCode}
      height="100%"
      editorDidMount={initEditor}
      onChange={props.onChange}
    ></MonacoEditor>
  )
})

JsEditor.displayName = 'JsEditor'

export default JsEditor
