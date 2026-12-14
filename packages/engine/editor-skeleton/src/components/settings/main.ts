import type {
  IDesigner,
  INode,
  Selection,
  SettingTopEntry,
} from '@cdlab996/lowcode-designer'
import type { Editor, IEventBus } from '@cdlab996/lowcode-editor-core'
import { createModuleEventBus } from '@cdlab996/lowcode-editor-core'
import { shallowRef } from '@vue/reactivity'

function generateSessionId(nodes: INode[]) {
  return nodes
    .map((node) => node.id)
    .sort()
    .join(',')
}

export class SettingsMain {
  private emitter: IEventBus = createModuleEventBus('SettingsMain')

  private _sessionId = ''

  private readonly _settings = shallowRef<SettingTopEntry | undefined>()

  get length(): number | undefined {
    return this._settings.value?.nodes.length
  }

  get componentMeta() {
    return this._settings.value?.componentMeta
  }

  get settings() {
    return this._settings.value
  }

  private disposeListener: () => void

  private _designer?: IDesigner

  get designer(): IDesigner | undefined {
    return this._designer
  }

  constructor(readonly editor: Editor) {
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
      this._settings.value = undefined
      return
    }

    if (!this._designer) {
      this._designer = nodes[0].document.designer
    }
    // With a single node, reuse the settingEntry mounted on the node instead of creating a parallel instance, so that
    // a node has exactly one SettingTopEntry system-wide and later getProp() calls return the same SettingField instance
    if (nodes.length === 1) {
      this._settings.value = nodes[0].settingEntry
    } else {
      this._settings.value = this._designer.createSettingEntry(nodes)
    }
  }

  purge() {
    this.disposeListener()
    this.emitter.removeAllListeners()
  }
}
