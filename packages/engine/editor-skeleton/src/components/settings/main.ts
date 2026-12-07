import type {
  IDesigner,
  INode,
  Selection,
  SettingTopEntry,
} from '@cdlab996/lowcode-designer'
import type { Editor, IEventBus } from '@cdlab996/lowcode-editor-core'
import {
  action,
  computed,
  createModuleEventBus,
  makeObservable,
  observableRef,
} from '@cdlab996/lowcode-editor-core'

function generateSessionId(nodes: INode[]) {
  return nodes
    .map((node) => node.id)
    .sort()
    .join(',')
}

export class SettingsMain {
  private emitter: IEventBus = createModuleEventBus('SettingsMain')

  private _sessionId = ''

  private _settings?: SettingTopEntry

  get length(): number | undefined {
    return this._settings?.nodes.length
  }

  get componentMeta() {
    return this._settings?.componentMeta
  }

  get settings() {
    return this._settings
  }

  private disposeListener: () => void

  private _designer?: IDesigner

  get designer(): IDesigner | undefined {
    return this._designer
  }

  constructor(readonly editor: Editor) {
    makeObservable<this, '_settings' | 'setup'>(this, {
      _settings: observableRef,
      length: computed,
      componentMeta: computed,
      settings: computed,
      setup: action,
    })
    this.init()
  }

  private async init() {
    const setupSelection = (selection?: Selection) => {
      if (selection) {
        this.setup(selection.getNodes())
      } else {
        this.setup([])
      }
    }
    this.editor.eventBus.on('designer.selection.change', setupSelection)
    this.disposeListener = () => {
      this.editor.removeListener('designer.selection.change', setupSelection)
    }
    const designer = await this.editor.onceGot('designer')
    this._designer = designer
    setupSelection(designer.currentSelection)
  }

  private setup(nodes: INode[]) {
    // check nodes change
    const sessionId = generateSessionId(nodes)
    if (sessionId === this._sessionId) {
      return
    }
    this._sessionId = sessionId
    if (nodes.length < 1) {
      this._settings = undefined
      return
    }

    if (!this._designer) {
      this._designer = nodes[0].document.designer
    }
    // With a single node, reuse the settingEntry mounted on the node instead of creating a parallel instance, so that
    // a node has exactly one SettingTopEntry system-wide and later getProp() calls return the same SettingField instance
    if (nodes.length === 1) {
      this._settings = nodes[0].settingEntry
    } else {
      this._settings = this._designer.createSettingEntry(nodes)
    }
  }

  purge() {
    this.disposeListener()
    this.emitter.removeAllListeners()
  }
}
