import type {
  IDesigner,
  INode,
  ISelection,
  SettingTopEntry,
} from '@cdlab996/lowcode-designer'
import type { IEventBus } from '@cdlab996/lowcode-engine-core'
import { createModuleEventBus } from '@cdlab996/lowcode-engine-core'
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

  constructor(readonly designer: IDesigner) {
    const setupSelection = (selection?: ISelection) => {
      this.setup(selection?.getNodes() ?? [])
    }
    this.disposeListener = designer.events.on(
      'designer.selection.change',
      setupSelection,
    )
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

    // With a single node, reuse the settingEntry mounted on the node instead of creating a parallel instance, so that
    // a node has exactly one SettingTopEntry system-wide and later getProp() calls return the same SettingField instance
    if (nodes.length === 1) {
      this._settings.value = nodes[0].settingEntry
    } else {
      this._settings.value = this.designer.createSettingEntry(nodes)
    }
  }

  purge() {
    this.disposeListener()
    this.emitter.removeAllListeners()
  }
}
