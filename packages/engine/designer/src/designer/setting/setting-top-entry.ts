import type { IEventBus } from '@cdlab996/lowcode-editor-core'
import {
  computed,
  createModuleEventBus,
  makeObservable,
  observableRef,
} from '@cdlab996/lowcode-editor-core'
import type {
  IPublicApiSetters,
  IPublicModelEditor,
  IPublicModelSettingTopEntry,
  IPublicTypeCustomView,
} from '@cdlab996/lowcode-types'
import { isCustomView } from '@cdlab996/lowcode-utils'
import type { IComponentMeta } from '../../component-meta'
import type { INode } from '../../document'
import type { IDesigner } from '../designer'
import type { ISettingEntry } from './setting-entry-type'
import type { ISettingField } from './setting-field'
import { SettingField } from './setting-field'

function generateSessionId(nodes: INode[]) {
  return nodes
    .map((node) => node.id)
    .sort()
    .join(',')
}

export interface ISettingTopEntry extends SettingTopEntry {}

export class SettingTopEntry
  implements ISettingEntry, IPublicModelSettingTopEntry<INode, ISettingField>
{
  private emitter: IEventBus = createModuleEventBus('SettingTopEntry')

  private _items: Array<ISettingField | IPublicTypeCustomView> = []

  private _componentMeta: IComponentMeta | null | undefined = null

  private _isSame = true

  private _settingFieldMap: { [prop: string]: ISettingField } = {}

  readonly path = []

  readonly top = this

  readonly parent = this

  get componentMeta() {
    return this._componentMeta
  }

  get items() {
    return this._items
  }

  /**
   * Same type
   */
  get isSameComponent(): boolean {
    return this._isSame
  }

  /**
   * Single
   */
  get isSingle(): boolean {
    return this.nodes.length === 1
  }

  get isLocked(): boolean {
    return this.first?.isLocked ?? false
  }

  /**
   * Multiple
   */
  get isMultiple(): boolean {
    return this.nodes.length > 1
  }

  readonly id: string

  get first(): INode | null {
    return this._first
  }

  _first: INode | null

  readonly designer: IDesigner | undefined

  readonly setters: IPublicApiSetters

  disposeFunctions: any[] = []

  constructor(
    readonly editor: IPublicModelEditor,
    readonly nodes: INode[],
  ) {
    makeObservable(this, {
      first: computed,
      _first: observableRef,
    })

    if (!Array.isArray(nodes) || nodes.length < 1) {
      throw new ReferenceError('nodes should not be empty')
    }
    this.id = generateSessionId(nodes)
    this._first = nodes[0]
    this.designer = this._first.document?.designer
    this.setters = editor.get('setters') as IPublicApiSetters

    // setups
    this.setupComponentMeta()

    // clear fields
    this.setupItems()

    this.disposeFunctions.push(this.setupEvents())
  }

  private setupComponentMeta() {
    // todo: enhance compile a temp configure.compiled
    const { first } = this
    const meta = first?.componentMeta
    const l = this.nodes.length
    let theSame = true
    for (let i = 1; i < l; i++) {
      const other = this.nodes[i]
      if (other.componentMeta !== meta) {
        theSame = false
        break
      }
    }
    if (theSame) {
      this._isSame = true
      this._componentMeta = meta
    } else {
      this._isSame = false
      this._componentMeta = null
    }
  }

  private setupItems() {
    if (this.componentMeta) {
      const settingFieldMap: { [prop: string]: ISettingField } = {}
      const settingFieldCollector = (
        name: string | number,
        field: ISettingField,
      ) => {
        settingFieldMap[name] = field
      }
      this._items = this.componentMeta.configure.map((item) => {
        if (isCustomView(item)) {
          return item
        }
        return new SettingField(this, item as any, settingFieldCollector)
      })
      this._settingFieldMap = settingFieldMap
    }
  }

  private setupEvents() {
    return this.componentMeta?.onMetadataChange(() => {
      this.setupItems()
    })
  }

  /**
   * Get the current prop value
   */
  getValue(): any {
    return this.first?.propsData
  }

  /**
   * Set the current prop value
   */
  setValue(val: any) {
    this.setProps(val)
    // TODO: emit value change
  }

  /**
   * Get a child item
   */
  get(propName: string | number): ISettingField | null {
    if (!propName) return null
    return (
      this._settingFieldMap[propName] ||
      new SettingField(this, { name: propName })
    )
  }

  /**
   * Set a child prop value
   */
  setPropValue(propName: string | number, value: any) {
    this.nodes.forEach((node) => {
      node.setPropValue(propName.toString(), value)
    })
  }

  /**
   * Clear a set value
   */
  clearPropValue(propName: string | number) {
    this.nodes.forEach((node) => {
      node.clearPropValue(propName.toString())
    })
  }

  /**
   * Get a child prop value. A read writes nothing: it neither creates the
   * prop nor turns a value on its path into a map or a list.
   */
  getPropValue(propName: string | number): any {
    const props = this.first?.props
    const path = propName.toString()
    const dot = path.indexOf('.')
    const entry = dot > 0 ? path.slice(0, dot) : path
    // `has` and `value` are the reaction points (`get` is an untracked action)
    if (!props?.has(entry)) return undefined
    const prop = props.get(entry)
    const value = prop?.value
    return entry === path ? value : props.get(path)?.getValue()
  }

  /**
   * Get a top-level extra prop value
   */
  getExtraPropValue(propName: string) {
    return this.first?.getExtraProp(propName, false)?.getValue()
  }

  /**
   * Set a top-level extra prop value
   */
  setExtraPropValue(propName: string, value: any) {
    this.nodes.forEach((node) => {
      node.getExtraProp(propName, true)?.setValue(value)
    })
  }

  // Set multiple prop values, replacing the existing ones
  setProps(data: object) {
    this.nodes.forEach((node) => {
      node.setProps(data as any)
    })
  }

  // Set multiple prop values, merging with the existing ones
  mergeProps(data: object) {
    this.nodes.forEach((node) => {
      node.mergeProps(data as any)
    })
  }

  private disposeItems() {
    this._items.forEach((item) => isPurgeable(item) && item.purge())
    this._items = []
  }

  purge() {
    this.disposeItems()
    this._settingFieldMap = {}
    this.emitter.removeAllListeners()
    this.disposeFunctions.forEach((f) => f?.())
    this.disposeFunctions = []
    this._first = null
  }

  getProp(propName: string | number) {
    return this.get(propName)
  }

  getId() {
    return this.id
  }

  getPage() {
    return this.first?.document
  }

  get node() {
    return this.getNode()
  }

  getNode() {
    return this.nodes[0]
  }
}

interface Purgeable {
  purge(): void
}

function isPurgeable(obj: any): obj is Purgeable {
  return obj && obj.purge
}
