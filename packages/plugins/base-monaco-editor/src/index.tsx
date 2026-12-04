import classNames from 'classnames'
import * as React from 'react'
import { useEffect, useMemo, useRef, useState } from 'react'
import './index.css'
import type { editor, IDisposable } from 'monaco-editor'
import type { IDiffMonacoEditorProps, ISingleMonacoEditorProps } from './helper'
import { INITIAL_OPTIONS, useEditor, WORD_EDITOR_INITIALIZING } from './helper'

export * from './monaco'

const SingleMonacoEditor = (props: ISingleMonacoEditorProps) => {
  const {
    onChange,
    enableOutline,
    width,
    height,
    language,
    supportFullScreen,
  } = props
  const onChangeRef = useRef(onChange)
  const [isFullScreen, setIsFullScreen] = useState(false)
  const [fullScreenStyle, setFullScreenStyle] = useState({})

  const {
    isEditorReady,
    focused,
    loading,
    containerRef,
    monacoRef,
    editorRef,
    valueRef,
  } = useEditor<editor.IStandaloneCodeEditor>('single', props)
  const subscriptionRef = useRef<IDisposable | undefined>(undefined)

  const className = classNames('lc-code-control', props.className, {
    've-focused': focused,
    've-outline': enableOutline,
  })

  const fullScreenClassName = classNames({
    'base-monaco-full-screen-icon': !isFullScreen,
    'base-monaco-full-screen-icon-cancel': isFullScreen,
  })

  const style = useMemo(() => ({ width, height }), [width, height])

  useEffect(() => {
    onChangeRef.current = onChange
  }, [onChange])

  useEffect(() => {
    if (isEditorReady) {
      const editorInstance = editorRef.current
      subscriptionRef.current?.dispose()
      subscriptionRef.current = editorInstance?.onDidChangeModelContent(
        (event) => {
          const editorValue = editorInstance.getModel()?.getValue()

          if (editorValue !== undefined && valueRef.current !== editorValue) {
            onChangeRef.current?.(editorValue, event)
          }
        },
      )
    }
  }, [editorRef, isEditorReady, subscriptionRef, valueRef])

  useEffect(() => {
    return () => {
      const editorInstance = editorRef.current
      subscriptionRef.current?.dispose()
      editorInstance?.getModel()?.dispose()
      // eslint-disable-next-line react-hooks/exhaustive-deps
      editorRef.current?.dispose()
    }
  }, [editorRef])

  useEffect(() => {
    const model = editorRef.current?.getModel()
    if (!isEditorReady || !model || !language) {
      return
    }

    monacoRef.current?.editor.setModelLanguage(model, language)
  }, [editorRef, isEditorReady, language, monacoRef])

  const fullScreen = () => {
    const editorInstance = editorRef.current
    if (!isFullScreen) {
      setIsFullScreen(true)
      setFullScreenStyle({
        width: 'auto',
        height: 'auto',
        position: 'fixed',
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 9998,
      })
      // Update the minimap options
      editorInstance?.updateOptions({
        ...editorInstance?.getOptions(),
        minimap: {
          enabled: true,
        },
      })
      editorInstance?.layout()
    } else {
      setIsFullScreen(false)
      editorInstance?.updateOptions({
        ...editorInstance?.getOptions(),
        minimap: {
          enabled: false,
        },
      })
      editorInstance?.layout()
    }
  }

  return (
    <div className={className} style={props.style}>
      {loading && <span className="loading">{WORD_EDITOR_INITIALIZING}</span>}

      <div
        ref={containerRef}
        className="react-monaco-editor-container"
        style={isFullScreen ? fullScreenStyle : style}
      >
        {supportFullScreen && (
          <div className={fullScreenClassName} onClick={fullScreen} />
        )}
      </div>
    </div>
  )
}

const DiffMonacoEditor = (props: IDiffMonacoEditorProps) => {
  const { enableOutline, width, height, language, original } = props

  const {
    isEditorReady,
    focused,
    loading,
    containerRef,
    monacoRef,
    editorRef,
  } = useEditor<editor.IStandaloneDiffEditor>('diff', props)

  const className = classNames('lc-code-control', props.className, {
    've-focused': focused,
    've-outline': enableOutline,
  })
  const style = useMemo(() => ({ width, height }), [width, height])

  useEffect(() => {
    if (!isEditorReady) {
      return
    }
    editorRef.current?.getModel()?.original.setValue(original ?? '')
  }, [editorRef, isEditorReady, original])

  useEffect(() => {
    return () => {
      editorRef.current?.getModel()?.original.dispose()
      editorRef.current?.getModel()?.modified.dispose()
      // eslint-disable-next-line react-hooks/exhaustive-deps
      editorRef.current?.dispose()
    }
  }, [editorRef])

  useEffect(() => {
    const models = editorRef.current?.getModel()
    if (!isEditorReady || !models || !language) {
      return
    }

    const { original: originalModel, modified: modifiedModel } = models

    monacoRef.current?.editor.setModelLanguage(originalModel, language)
    monacoRef.current?.editor.setModelLanguage(modifiedModel, language)
  }, [editorRef, isEditorReady, language, monacoRef])

  return (
    <div className={className} style={props.style}>
      {loading && <span className="loading">{WORD_EDITOR_INITIALIZING}</span>}
      <div
        ref={containerRef}
        className="react-monaco-editor-container react-monaco-editor-diff-container"
        style={style}
      />
    </div>
  )
}

const DiffMonacoEditorComponent = Object.assign(DiffMonacoEditor, {
  displayName: 'DiffMonacoEditor',
  defaultProps: {
    width: '100%',
    height: 150,
    defaultValue: '',
    language: 'javascript',
    options: INITIAL_OPTIONS,
    editorDidMount: noop,
    editorWillMount: noop,
    onChange: noop,
  },
})

export const SingleMonacoEditorComponent = Object.assign(SingleMonacoEditor, {
  displayName: 'SingleMonacoEditor',
  defaultProps: {
    width: '100%',
    height: 150,
    defaultValue: '',
    language: 'javascript',
    options: INITIAL_OPTIONS,
    editorDidMount: noop,
    editorWillMount: noop,
    onChange: noop,
  },
  MonacoDiffEditor: DiffMonacoEditorComponent,
})

export default SingleMonacoEditorComponent

function noop() {}
