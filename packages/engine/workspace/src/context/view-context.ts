import {
  computed,
  makeObservable,
  observable,
} from '@cdlab996/lowcode-editor-core'
import type {
  IPublicEditorViewConfig,
  IPublicTypeEditorView,
} from '@cdlab996/lowcode-types'
import { IPublicEnumPluginRegisterLevel } from '@cdlab996/lowcode-types'
import { flow } from 'mobx'
import type { IWorkspace } from '../workspace'
import type { IBasicContext } from './base-context'
import { BasicContext } from './base-context'
import type { IEditorWindow } from '../window'
import { getWebviewPlugin } from '../inner-plugins/webview'

export interface IViewContext extends IBasicContext {
  editorWindow: IEditorWindow

  viewName: string

  viewType: 'editor' | 'webview'
}

export class Context extends BasicContext implements IViewContext {
  viewName = 'editor-view'

  instance: IPublicEditorViewConfig

  viewType: 'editor' | 'webview'

  _activate = false

  isInit: boolean = false

  init = flow(function* (this: Context) {
    if (this.viewType === 'webview') {
      const url = yield this.instance?.url?.()
      yield this.plugins.register(getWebviewPlugin(url, this.viewName))
    } else {
      yield this.registerInnerPlugins()
    }
    yield this.instance?.init?.()
    yield this.innerPlugins.init()
    this.isInit = true
  })

  constructor(
    public workspace: IWorkspace,
    public editorWindow: IEditorWindow,
    public editorView: IPublicTypeEditorView,
    options: Object | undefined,
  ) {
    super(
      workspace,
      editorView.viewName,
      IPublicEnumPluginRegisterLevel.EditorView,
      editorWindow,
    )
    this.viewType = editorView.viewType || 'editor'
    this.viewName = editorView.viewName
    this.instance = editorView(
      this.innerPlugins._getLowCodePluginContext({
        pluginName: 'any',
      }),
      options,
    )
    makeObservable(this, {
      _activate: observable,
      isInit: observable,
      active: computed,
    })
  }

  get active() {
    return this._activate
  }

  onSimulatorRendererReady = (): Promise<void> => {
    return new Promise((resolve) => {
      this.project.onSimulatorRendererReady(() => {
        resolve()
      })
    })
  }

  setActivate = (_activate: boolean) => {
    this._activate = _activate
    this.innerHotkey.activate(this._activate)
  }

  async save() {
    return await this.instance?.save?.()
  }
}
