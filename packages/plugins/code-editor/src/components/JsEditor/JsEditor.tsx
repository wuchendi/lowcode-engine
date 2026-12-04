import MonacoEditor from '@cdlab996/lowcode-plugin-base-monaco-editor'
import type { IEditorInstance } from '@cdlab996/lowcode-plugin-base-monaco-editor/helper'
import type {
  IPublicApiMaterial,
  IPublicTypeRootSchema,
} from '@cdlab996/lowcode-types'
import type { Monaco } from '@monaco-editor/loader'
import type { editor as Editor } from 'monaco-editor'
import type { MutableRefObject } from 'react'
import React, {
  forwardRef,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react'
import { generate } from 'short-uuid'
import type { Framework } from '../../frameworks'
import { isFunction } from '../../utils'
import type { FunctionEventParams } from './insert'

export type { FunctionEventParams } from './insert'

export interface JsEditorProps {
  jsCode?: string
  material: IPublicApiMaterial
  /** The framework of the page code. */
  framework: Framework
}

export interface JsEditorInst {
  code: MutableRefObject<string>
  monaco: MutableRefObject<Monaco>
  addFunction(params: FunctionEventParams): void
  focusByFunctionName(name: string): void
  transformSchema(
    rawSchema: IPublicTypeRootSchema,
  ): IPublicTypeRootSchema | void
}

function getLibraryMap(material: IPublicApiMaterial, framework: Framework) {
  const packages = material.getAssets()?.packages ?? []
  const packageMap: Record<string, string> = { ...framework.globals }
  packages.forEach(({ package: _pkg, library }) => {
    if (_pkg) {
      packageMap[_pkg] = library
    }
  })
  return packageMap
}

const JsEditor = forwardRef<JsEditorInst, JsEditorProps>((props, ref) => {
  const monacoRef = useRef<Monaco | undefined>(undefined)
  const editorRef = useRef<Editor.ICodeEditor | undefined>(undefined)
  const codeRef = useRef<string>(props.jsCode || '')

  const [instance] = useState<JsEditorInst>(() => ({
    code: codeRef as MutableRefObject<string>,
    monaco: monacoRef as MutableRefObject<Monaco>,
    transformSchema(
      rawSchema: IPublicTypeRootSchema,
    ): IPublicTypeRootSchema | void {
      const code = codeRef.current
      const {
        state: _state,
        methods: _methods,
        lifeCycles: _lifeCycles,
        ...rest
      } = rawSchema
      const transformed: IPublicTypeRootSchema = { ...rest }
      const libraryMap = getLibraryMap(props.material, props.framework)
      const { state, methods, lifeCycles, meta } = props.framework.transform(
        transformed.id || (transformed.id = generate()),
        code,
        libraryMap,
      )

      if (Object.keys(state).length > 0) transformed.state = state
      if (Object.keys(methods).length > 0) transformed.methods = methods
      if (Object.keys(lifeCycles).length > 0)
        transformed.lifeCycles = lifeCycles

      transformed.meta = { ...transformed.meta, ...meta, originCode: code }
      return transformed
    },
    focusByFunctionName(name: string) {
      const { current: monacoEditor } = editorRef
      const model = monacoEditor?.getModel()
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
          if (monacoEditor) {
            monacoEditor.revealLineInCenter(matchedResult.range.startLineNumber)
            monacoEditor.setPosition({
              column: matchedResult.range.endColumn,
              lineNumber: matchedResult.range.endLineNumber,
            })
            monacoEditor.focus()
          }
        }, 100)
      }
    },
    addFunction(params: FunctionEventParams) {
      const model = editorRef.current?.getModel()
      if (!model) return
      model.setValue(props.framework.insertFunction(codeRef.current, params))
      params.functionName && this.focusByFunctionName(params.functionName)
    },
  }))

  // Another page opened: its code replaces the edited one
  useEffect(() => {
    codeRef.current = props.jsCode || ''
  }, [props.jsCode])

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

    monaco.languages.typescript.typescriptDefaults.setDiagnosticsOptions({
      noSemanticValidation: false,
      noSyntaxValidation: false,
      noSuggestionDiagnostics: true,
    })

    monaco.languages.typescript.typescriptDefaults.setCompilerOptions({
      target: monaco.languages.typescript.ScriptTarget.ESNext,
      allowNonTsExtensions: true,
      moduleResolution: monaco.languages.typescript.ModuleResolutionKind.NodeJs,
      module: monaco.languages.typescript.ModuleKind.ESNext,
      noEmit: true,
      esModuleInterop: true,
      jsx: monaco.languages.typescript.JsxEmit.Preserve,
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
      onChange={(code) => (codeRef.current = code)}
    ></MonacoEditor>
  )
})

JsEditor.displayName = 'JsEditor'

export default JsEditor
