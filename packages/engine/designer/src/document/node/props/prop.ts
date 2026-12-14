import { engineConfig } from '@cdlab996/lowcode-editor-core'
import type {
  IPublicModelProp,
  IPublicTypeCompositeValue,
  IPublicTypeJSSlot,
  IPublicTypeNodeData,
  IPublicTypeSlotSchema,
} from '@cdlab996/lowcode-types'
import { GlobalEvent, IPublicEnumTransformStage } from '@cdlab996/lowcode-types'
import {
  hasOwnProperty,
  isJSExpression,
  isJSSlot,
  isNodeSchema,
  isPlainObject,
  uniqueId,
} from '@cdlab996/lowcode-utils'
import { ref, shallowReactive, shallowRef } from '@vue/reactivity'
import type { INode, ISlotNode } from '../node'
import type { IPropParent, IProps } from './props'
import { valueToSource } from './value-to-source'

export const UNSET = Symbol.for('unset')
// eslint-disable-next-line no-redeclare
export type UNSET = typeof UNSET

export interface IProp
  extends Omit<IPublicModelProp<INode>, 'exportSchema' | 'node'>,
    IPropParent {
  spread: boolean

  key: string | number | undefined

  readonly props: IProps

  readonly owner: INode

  delete(prop: IProp): void

  export(stage: IPublicEnumTransformStage): IPublicTypeCompositeValue

  getNode(): INode

  getAsString(): string

  unset(): void

  get value(): IPublicTypeCompositeValue | UNSET

  compare(other: IProp | null): number

  isUnset(): boolean

  purge(): void

  setupItems(): IProp[] | null

  isVirtual(): boolean

  get type(): ValueTypes

  get size(): number

  get code(): string
}

export type ValueTypes =
  'unset' | 'literal' | 'map' | 'list' | 'expression' | 'slot'

export class Prop implements IProp, IPropParent {
  readonly isProp = true

  readonly owner: INode

  private readonly _key = ref<string | number | undefined>()

  /**
   * Key
   */
  get key() {
    return this._key.value
  }

  set key(key: string | number | undefined) {
    this._key.value = key
  }

  private readonly _spread = ref(false)

  /**
   * Extra value
   */
  get spread() {
    return this._spread.value
  }

  set spread(spread: boolean) {
    this._spread.value = spread
  }

  readonly props: IProps

  readonly options: any

  readonly id = uniqueId('prop$')

  private readonly _type = shallowRef<ValueTypes>('unset')

  /**
   * Prop type
   */
  get type(): ValueTypes {
    return this._type.value
  }

  /** The value as set: the caller's object, not a copy */
  private readonly _value = shallowRef<any>(UNSET)

  /**
   * Prop value
   */
  get value(): IPublicTypeCompositeValue | UNSET {
    return this.export(IPublicEnumTransformStage.Serilize)
  }

  private _code: string | null = null

  /**
   * Get the expression value
   */
  get code() {
    if (isJSExpression(this.value)) {
      return this.value.value
    }
    // todo: JSFunction ...
    if (this.type === 'slot') {
      return JSON.stringify(
        this._slotNode.value!.export(IPublicEnumTransformStage.Save),
      )
    }
    return this._code != null ? this._code : JSON.stringify(this.value)
  }

  /**
   * Set the expression value
   */
  set code(code: string) {
    if (isJSExpression(this._value.value)) {
      this.setValue({
        ...this._value.value,
        value: code,
      })
      this._code = code
      return
    }

    try {
      const v = JSON.parse(code)
      this.setValue(v)
      this._code = code
      return
    } catch (e) {
      // ignore
    }

    this.setValue({
      type: 'JSExpression',
      value: code,
      mock: this._value.value,
    })
    this._code = code
  }

  private readonly _slotNode = shallowRef<INode | null>()

  get slotNode(): INode | null {
    return this._slotNode.value || null
  }

  /** The child props of a list or a map; built when the value is set */
  private readonly _items = shallowRef<IProp[] | null>(null)

  /**
   * The child props by key. A new value of the same shape reuses them, so
   * whoever read a child prop keeps following its value.
   */
  private readonly _maps = shallowRef<Map<string | number, IProp> | null>(null)

  private get items(): IProp[] | null {
    return this._items.value
  }

  private get maps(): Map<string | number, IProp> | null {
    return this._items.value ? this._maps.value : null
  }

  /** Builds the child props of a list or a map from the value. */
  private buildItems() {
    const type = this._type.value
    if (type !== 'list' && type !== 'map') {
      this._items.value = null
      this._maps.value = null
      return
    }
    const data = this._value.value
    const reused = this._maps.value
    const maps = shallowReactive(new Map<string | number, IProp>())
    const items: IProp[] = shallowReactive([])
    const keys: (string | number)[] =
      type === 'list'
        ? data.map((_: any, idx: number) => idx)
        : Object.keys(data)
    for (const key of keys) {
      const id = String(key)
      let prop = reused?.get(id)
      if (prop) {
        prop.key = key
        prop.setValue(data[key])
      } else {
        prop = new Prop(this, data[key], key)
      }
      maps.set(id, prop)
      items.push(prop)
    }
    this._items.value = items.length ? items : null
    this._maps.value = maps
  }

  get path(): string[] {
    return (this.parent.path || []).concat(this.key as string)
  }

  /**
   * Number of elements
   */
  get size(): number {
    return this.items?.length || 0
  }

  private purged = false

  /** Puts a prop read from a value without props into it, once written. */
  private attach?: () => void

  constructor(
    public parent: IPropParent,
    value:
      | IPublicTypeCompositeValue
      | IPublicTypeNodeData
      | IPublicTypeNodeData[]
      | UNSET = UNSET,
    key?: string | number,
    spread = false,
    options = {},
  ) {
    this.owner = parent.owner
    this.props = parent.props
    this.key = key
    this.spread = spread
    this.options = options
    if (value !== UNSET) {
      this.setValue(value)
    }
    this.setupItems()
  }

  /** The child props, built from the value if a purge dropped them */
  setupItems() {
    if (!this._items.value) this.buildItems()
    return this._items.value
  }

  /**
   * @see SettingTarget
   */
  getPropValue(propName: string | number): any {
    return this.get(propName)!.getValue()
  }

  /**
   * @see SettingTarget
   */
  setPropValue(propName: string | number, value: any): void {
    this.set(propName, value)
  }

  /**
   * @see SettingTarget
   */
  clearPropValue(propName: string | number): void {
    this.get(propName, false)?.unset()
  }

  export(
    stage: IPublicEnumTransformStage = IPublicEnumTransformStage.Save,
  ): IPublicTypeCompositeValue {
    const type = this._type.value
    if (
      stage === IPublicEnumTransformStage.Render &&
      this.key === '___condition___'
    ) {
      // In the designer every component is shown by default unless enableCondition is enabled
      if (engineConfig?.get('enableCondition') !== true) {
        return true
      }
      return this._value.value
    }

    if (type === 'unset') {
      return undefined
    }

    if (type === 'literal' || type === 'expression') {
      return this._value.value
    }

    if (type === 'slot') {
      const schema = this._slotNode.value?.export(stage) || ({} as any)
      if (stage === IPublicEnumTransformStage.Render) {
        return {
          type: 'JSSlot',
          params: schema.params,
          value: schema,
          id: schema.id,
        }
      }
      return {
        type: 'JSSlot',
        params: schema.params,
        value: schema.children,
        title: schema.title,
        name: schema.name,
        id: schema.id,
      }
    }

    if (type === 'map') {
      if (!this._items.value) {
        return this._value.value
      }
      let maps: any
      this.items!.forEach((prop, key) => {
        if (!prop.isUnset()) {
          const v = prop.export(stage)
          if (v !== undefined) {
            maps = maps || {}
            maps[prop.key || key] = v
          }
        }
      })
      return maps
    }

    if (type === 'list') {
      if (!this._items.value) {
        return this._value.value
      }
      return this.items!.map((prop) => {
        const v = prop?.export(stage)
        // A record without values keeps its place in the list
        return v === undefined && prop?.type === 'map' ? {} : v
      })
    }
  }

  getAsString(): string {
    if (this.type === 'literal') {
      return this._value.value ? String(this._value.value) : ''
    }
    return ''
  }

  /**
   * set value, val should be JSON Object
   */
  setValue(
    val:
      | IPublicTypeCompositeValue
      | IPublicTypeNodeData
      | IPublicTypeNodeData[],
  ) {
    const { attach } = this
    this.attach = undefined
    attach?.()
    // A purged item prop is reused when its parent gets a new value: it
    // rebuilds its children and slot even for the same value
    const wasPurged = this.purged
    this.purged = false
    const wasUnset = this._type.value === 'unset'
    // An unset prop keeps the value it had
    if (val === this._value.value && !wasUnset && !wasPurged) return
    const oldValue = this._value.value
    this._value.value = val
    this._code = null
    const t = typeof val
    if (val == null) {
      // this._value = undefined;
      this._type.value = 'literal'
    } else if (t === 'string' || t === 'number' || t === 'boolean') {
      this._type.value = 'literal'
    } else if (Array.isArray(val)) {
      this._type.value = 'list'
    } else if (isPlainObject(val)) {
      if (isJSSlot(val)) {
        this.setAsSlot(val)
      } else if (isJSExpression(val)) {
        this._type.value = 'expression'
      } else {
        this._type.value = 'map'
      }
    } /* istanbul ignore next */ else {
      this._type.value = 'expression'
      this._value.value = {
        type: 'JSExpression',
        value: valueToSource(val),
      }
    }

    this.dispose()
    this.buildItems()

    if (wasUnset || oldValue !== this._value.value) {
      this.emitChange({ oldValue })
    }
  }

  emitChange = ({
    oldValue,
  }: {
    oldValue: IPublicTypeCompositeValue | UNSET
  }) => {
    const editor = this.owner.document?.designer.editor
    const propsInfo = {
      key: this.key,
      prop: this,
      oldValue,
      newValue: this.type === 'unset' ? undefined : this._value.value,
    }

    editor?.eventBus.emit(GlobalEvent.Node.Prop.InnerChange, {
      node: this.owner as any,
      ...propsInfo,
    })

    this.owner?.emitPropChange?.(propsInfo)
  }

  getValue(): IPublicTypeCompositeValue {
    return this.export(IPublicEnumTransformStage.Serilize)
  }

  private dispose() {
    this._items.value?.forEach((prop) => prop.purge())
    this._items.value = null
    if (this._type.value !== 'slot' && this._slotNode.value) {
      this._slotNode.value.remove()
      this._slotNode.value = undefined
    }
  }

  setAsSlot(data: IPublicTypeJSSlot) {
    this._type.value = 'slot'
    let slotSchema: IPublicTypeSlotSchema
    // When data.value is shaped like { componentName: 'Slot' }, reuse part of the slotSchema data
    if (
      isPlainObject(data.value) &&
      isNodeSchema(data.value) &&
      data.value?.componentName === 'Slot'
    ) {
      const value = data.value as IPublicTypeSlotSchema
      slotSchema = {
        componentName: 'Slot',
        title: value.title || value.props?.slotTitle,
        id: value.id,
        name: value.name || value.props?.slotName,
        params: value.params || value.props?.slotParams,
        children: value.children,
      } as IPublicTypeSlotSchema
    } else {
      slotSchema = {
        componentName: 'Slot',
        title: data.title,
        id: data.id,
        name: data.name,
        params: data.params,
        children: data.value,
      }
    }

    if (this._slotNode.value) {
      this._slotNode.value.import(slotSchema)
    } else {
      const { owner } = this.props
      const slotNode = owner.document?.createNode<ISlotNode>(slotSchema)
      this._slotNode.value = slotNode
      if (slotNode) {
        owner.addSlot(slotNode)
        slotNode.internalSetSlotFor(this)
      }
    }
  }

  /**
   * Unset the value
   */
  unset() {
    if (this._type.value !== 'unset') {
      this._type.value = 'unset'
      this.emitChange({
        oldValue: this._value.value,
      })
    }
  }

  /**
   * Whether the value is unset
   */
  isUnset() {
    return this._type.value === 'unset'
  }

  isVirtual() {
    return typeof this.key === 'string' && this.key.charAt(0) === '!'
  }

  /**
   * @returns  0: the same 1: maybe & like 2: not the same
   */
  compare(other: IProp | null): number {
    if (!other || other.isUnset()) {
      return this.isUnset() ? 0 : 2
    }
    if (other.type !== this.type) {
      return 2
    }
    // list
    if (this.type === 'list') {
      return this.size === other.size ? 1 : 2
    }
    if (this.type === 'map') {
      return 1
    }

    // 'literal' | 'map' | 'expression' | 'slot'
    return this.code === other.code ? 0 : 2
  }

  /**
   * Get a prop
   * @param createIfNone whether to create one if it does not exist
   */
  get(path: string | number, createIfNone = true): IProp | null {
    const type = this._type.value
    if (
      type !== 'map' &&
      type !== 'list' &&
      type !== 'unset' &&
      !createIfNone
    ) {
      return null
    }

    const maps = type === 'map' ? this.maps : null
    const items = type === 'list' ? this.items : null

    let entry = path
    let nest = ''
    if (typeof path !== 'number') {
      const i = path.indexOf('.')
      if (i > 0) {
        nest = path.slice(i + 1)
        if (nest) {
          entry = path.slice(0, i)
        }
      }
    }

    let prop: any
    if (type === 'list') {
      if (isValidArrayIndex(entry, this.size)) {
        prop = items![entry]
      }
    } else if (type === 'map') {
      prop = maps?.get(entry)
    }

    if (prop) {
      return nest ? prop.get(nest, createIfNone) : prop
    }

    if (createIfNone) {
      prop = new Prop(this, UNSET, entry)
      if (
        type === 'map' ||
        type === 'list' ||
        (type === 'unset' && !this.attach)
      ) {
        this.set(entry, prop, true)
      } else {
        // A read keeps the value: writing the prop replaces it
        prop.attach = () => this.set(entry, prop, true)
      }
      if (nest) {
        return prop.get(nest, true)
      }

      return prop
    }

    return null
  }

  /**
   * Remove itself from the parent
   */
  remove() {
    this.parent.delete(this)
    this.unset()
  }

  /**
   * Delete an item
   */
  delete(prop: IProp): void {
    const items = this._items.value
    /* istanbul ignore else */
    if (items) {
      const i = items.indexOf(prop)
      if (i > -1) {
        items.splice(i, 1)
        prop.purge()
      }
      if (prop.key) {
        this._maps.value?.delete(String(prop.key))
      }
    }
  }

  /**
   * Delete a key
   */
  deleteKey(key: string): void {
    /* istanbul ignore else */
    if (this.maps) {
      const prop = this.maps.get(key)
      if (prop) {
        this.delete(prop)
      }
    }
  }

  /**
   * Add a value to the list
   *
   * @param force force
   */
  add(value: IPublicTypeCompositeValue, force = false): IProp | null {
    const type = this._type.value
    if (type !== 'list' && type !== 'unset' && !force) {
      return null
    }
    if (type === 'unset' || (force && type !== 'list')) {
      this.setValue([])
    }
    const prop = new Prop(this, value)
    this.ensureItems().push(prop)
    return prop
  }

  /**
   * Set a value in the map
   *
   * @param force force
   */
  set(
    key: string | number,
    value: IPublicTypeCompositeValue | Prop,
    force = false,
  ) {
    const type = this._type.value
    if (type !== 'map' && type !== 'list' && type !== 'unset' && !force) {
      return null
    }
    if (type === 'unset' || (force && type !== 'map')) {
      if (isValidArrayIndex(key)) {
        if (type !== 'list') {
          this.setValue([])
        }
      } else {
        this.setValue({})
      }
    }
    const prop = isProp(value) ? value : new Prop(this, value, key)
    if (this.type === 'list') {
      if (!isValidArrayIndex(key)) {
        return null
      }
      this.ensureItems()[key] = prop
    } else if (this.type === 'map') {
      const items = this.ensureItems()
      this._maps.value ??= shallowReactive(new Map())
      const maps = this._maps.value
      const orig = maps.get(key)
      if (orig) {
        // replace
        const i = items.indexOf(orig)
        if (i > -1) {
          items.splice(i, 1, prop)[0].purge()
        }
      } else {
        items.push(prop)
      }
      maps.set(key, prop)
    } /* istanbul ignore next */ else {
      return null
    }

    return prop
  }

  private ensureItems(): IProp[] {
    this._items.value ??= shallowReactive([])
    return this._items.value
  }

  /**
   * Whether the key exists
   */
  has(key: string): boolean {
    if (this._type.value !== 'map') {
      return false
    }
    if (this._maps.value) {
      return this._maps.value.has(key)
    }
    return hasOwnProperty(this._value.value, key)
  }

  /**
   * Purge and destroy
   */
  purge() {
    if (this.purged) {
      return
    }
    this.purged = true
    this._items.value?.forEach((item) => item.purge())
    this._items.value = null
    this._maps.value = null
    const slotNode = this._slotNode.value
    if (slotNode && slotNode.slotFor === this) {
      slotNode.remove()
      this._slotNode.value = undefined
    }
  }

  /**
   * Iterator
   */
  [Symbol.iterator](): { next(): { value: IProp } } {
    let index = 0
    const { items } = this
    const length = items?.length || 0
    return {
      next() {
        if (index < length) {
          return {
            value: items![index++],
            done: false,
          }
        }
        return {
          value: undefined as any,
          done: true,
        }
      },
    }
  }

  /**
   * Iterate
   */
  forEach(fn: (item: IProp, key: number | string | undefined) => void): void {
    const { items } = this
    if (!items) {
      return
    }
    const isMap = this._type.value === 'map'
    items.forEach((item, index) => {
      return isMap ? fn(item, item.key) : fn(item, index)
    })
  }

  /**
   * Iterate
   */
  map<T>(fn: (item: IProp, key: number | string | undefined) => T): T[] | null {
    const { items } = this
    if (!items) {
      return null
    }
    const isMap = this._type.value === 'map'
    return items.map((item, index) => {
      return isMap ? fn(item, item.key) : fn(item, index)
    })
  }

  getProps() {
    return this.props
  }

  getNode() {
    return this.owner
  }
}

export function isProp(obj: any): obj is Prop {
  return obj && obj.isProp
}

export function isValidArrayIndex(key: any, limit = -1): key is number {
  const n = parseFloat(String(key))
  return (
    n >= 0 && Math.floor(n) === n && isFinite(n) && (limit < 0 || n < limit)
  )
}
