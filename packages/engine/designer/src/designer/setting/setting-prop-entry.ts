import type { IEventBus } from '@cdlab996/lowcode-editor-core'
import {
  computed,
  createModuleEventBus,
  makeObservable,
  observableRef,
  runInAction,
} from '@cdlab996/lowcode-editor-core'
import type {
  IPublicApiSetters,
  IPublicModelEditor,
  IPublicModelSettingField,
  IPublicTypeFieldExtraProps,
  IPublicTypeSetValueOptions,
} from '@cdlab996/lowcode-types'
import { GlobalEvent } from '@cdlab996/lowcode-types'
import {
  isJSExpression,
  isSettingField,
  uniqueId,
} from '@cdlab996/lowcode-utils'
import type { IComponentMeta } from '../../component-meta'
import type { INode } from '../../document'
import type { IDesigner } from '../designer'
import type { ISettingEntry } from './setting-entry-type'
import type { ISettingField } from './setting-field'
import type { ISettingTopEntry } from './setting-top-entry'

export interface ISettingPropEntry extends ISettingEntry {
  readonly isGroup: boolean

  get props(): ISettingTopEntry

  get name(): string | number | undefined

  valueChange(options: IPublicTypeSetValueOptions): void

  getKey(): string | number | undefined

  setKey(key: string | number): void

  getDefaultValue(): any

  setUseVariable(flag: boolean): void

  getProps(): ISettingTopEntry

  isUseVariable(): boolean

  getMockOrValue(): any

  remove(): void

  setValue(
    val: any,
    isHotValue?: boolean,
    force?: boolean,
    extraOptions?: IPublicTypeSetValueOptions,
  ): void

  internalToShellField(): IPublicModelSettingField
}

export class SettingPropEntry implements ISettingPropEntry {
  // === static properties ===
  readonly editor: IPublicModelEditor

  readonly isSameComponent: boolean

  readonly isMultiple: boolean

  readonly isSingle: boolean

  readonly setters: IPublicApiSetters

  readonly nodes: INode[]

  readonly componentMeta: IComponentMeta | null | undefined

  readonly designer: IDesigner | undefined

  readonly top: ISettingTopEntry

  readonly isGroup: boolean

  readonly type: 'field' | 'group'

  readonly id = uniqueId('entry')

  readonly emitter: IEventBus = createModuleEventBus('SettingPropEntry')

  // ==== dynamic properties ====
  private _name: string | number | undefined

  get name() {
    return this._name
  }

  get path() {
    const path = this.parent.path.slice()
    if (this.type === 'field' && this.name?.toString()) {
      path.push(this.name)
    }
    return path
  }

  extraProps: IPublicTypeFieldExtraProps = {}

  constructor(
    readonly parent: ISettingTopEntry | ISettingField,
    name: string | number | undefined,
    type?: 'field' | 'group',
  ) {
    makeObservable<this, '_name'>(this, {
      _name: observableRef,
      path: computed,
      valueState: computed,
    })
    if (type == null) {
      const c = typeof name === 'string' ? name.slice(0, 1) : ''
      if (c === '#') {
        this.type = 'group'
      } else {
        this.type = 'field'
      }
    } else {
      this.type = type
    }
    // initial self properties
    this._name = name
    this.isGroup = this.type === 'group'

    // copy parent static properties
    this.editor = parent.editor
    this.nodes = parent.nodes
    this.setters = parent.setters
    this.componentMeta = parent.componentMeta
    this.isSameComponent = parent.isSameComponent
    this.isMultiple = parent.isMultiple
    this.isSingle = parent.isSingle
    this.designer = parent.designer
    this.top = parent.top
  }

  getId() {
    return this.id
  }

  setKey(key: string | number) {
    if (this.type !== 'field') {
      return
    }
    const propName = this.path.join('.')
    let l = this.nodes.length
    while (l-- > 0) {
      this.nodes[l].getProp(propName, true)!.key = key
    }
    this._name = key
  }

  getKey() {
    return this._name
  }

  remove() {
    if (this.type !== 'field') {
      return
    }
    const propName = this.path.join('.')
    let l = this.nodes.length
    while (l-- > 0) {
      this.nodes[l].getProp(propName)?.remove()
    }
  }

  // ====== Current prop read/write =====

  /**
   * Check whether the current prop values are consistent
   * -1 mixed values
   * 0 no value
   * 1 similar values, e.g. arrays of the same length
   * 2 single value
   */
  /* istanbul ignore next */
  get valueState(): number {
    return runInAction(() => {
      if (this.type !== 'field') {
        const { getValue } = this.extraProps
        return getValue
          ? getValue(this.internalToShellField()!, undefined) === undefined
            ? 0
            : 1
          : 0
      }
      if (this.nodes.length === 1) {
        return 2
      }
      const propName = this.path.join('.')
      const first = this.nodes[0].getProp(propName, false)
      let l = this.nodes.length
      let state = 2
      while (--l > 0) {
        const next = this.nodes[l].getProp(propName, false)
        const s = first ? first.compare(next) : !next || next.isUnset() ? 0 : 2
        if (s > 1) {
          return -1
        }
        if (s === 1) {
          state = 1
        }
      }
      if (state === 2 && (!first || first.isUnset())) {
        return 0
      }
      return state
    })
  }

  /**
   * Get the current prop value
   */
  getValue(): any {
    let val: any
    if (this.type === 'field' && this.name?.toString()) {
      val = this.parent.getPropValue(this.name)
    }
    const { getValue } = this.extraProps
    try {
      return getValue ? getValue(this.internalToShellField()!, val) : val
    } catch (e) {
      console.warn(e)
      return val
    }
  }

  /**
   * Set the current prop value
   */
  setValue(
    val: any,
    isHotValue?: boolean,
    force?: boolean,
    extraOptions?: IPublicTypeSetValueOptions,
  ) {
    const oldValue = this.getValue()
    if (this.type === 'field') {
      this.name?.toString() && this.parent.setPropValue(this.name, val)
    }

    const { setValue } = this.extraProps
    if (setValue && !extraOptions?.disableMutator) {
      try {
        setValue(this.internalToShellField()!, val)
      } catch (e) {
        /* istanbul ignore next */
        console.warn(e)
      }
    }
    this.notifyValueChange(oldValue, val)
    // With fromSetHotValue, valueChange was already called in setHotValue
    if (!extraOptions?.fromSetHotValue) {
      this.valueChange(extraOptions)
    }
  }

  /**
   * Clear the set value
   */
  clearValue() {
    if (this.type === 'field') {
      this.name?.toString() && this.parent.clearPropValue(this.name)
    }
    const { setValue } = this.extraProps
    if (setValue) {
      try {
        setValue(this.internalToShellField()!, undefined)
      } catch (e) {
        /* istanbul ignore next */
        console.warn(e)
      }
    }
  }

  /**
   * Get a child item
   */
  get(propName: string | number) {
    const path = this.path.concat(propName).join('.')
    return this.top.get(path)
  }

  /**
   * Set a child prop value
   */
  setPropValue(propName: string | number, value: any) {
    const path = this.path.concat(propName).join('.')
    this.top.setPropValue(path, value)
  }

  /**
   * Clear a set value
   */
  clearPropValue(propName: string | number) {
    const path = this.path.concat(propName).join('.')
    this.top.clearPropValue(path)
  }

  /**
   * Get a child prop value
   */
  getPropValue(propName: string | number): any {
    return this.top.getPropValue(this.path.concat(propName).join('.'))
  }

  /**
   * Get a top-level extra prop value
   */
  getExtraPropValue(propName: string) {
    return this.top.getExtraPropValue(propName)
  }

  /**
   * Set a top-level extra prop value
   */
  setExtraPropValue(propName: string, value: any) {
    this.top.setExtraPropValue(propName, value)
  }

  getNode() {
    return this.nodes[0]
  }

  getProps() {
    return this.top
  }

  // add settingfield props
  get props() {
    return this.top
  }

  onValueChange(func: () => any) {
    this.emitter.on('valuechange', func)

    return () => {
      this.emitter.removeListener('valuechange', func)
    }
  }

  valueChange(options: IPublicTypeSetValueOptions = {}) {
    this.emitter.emit('valuechange', options)

    if (this.parent && isSettingField(this.parent)) {
      ;(this.parent as ISettingField).valueChange(options)
    }
  }

  notifyValueChange(oldValue: any, newValue: any) {
    this.editor.eventBus.emit(GlobalEvent.Node.Prop.Change, {
      node: this.getNode(),
      prop: this,
      oldValue,
      newValue,
    })
  }

  getDefaultValue() {
    return this.extraProps.defaultValue
  }

  setUseVariable(flag: boolean) {
    if (this.isUseVariable() === flag) {
      return
    }
    const v = this.getValue()
    if (this.isUseVariable()) {
      this.setValue(v.mock)
    } else {
      this.setValue({
        type: 'JSExpression',
        value: '',
        mock: v,
      })
    }
  }

  isUseVariable() {
    return isJSExpression(this.getValue())
  }

  getMockOrValue() {
    const v = this.getValue()
    if (isJSExpression(v)) {
      return v.mock
    }
    return v
  }

  internalToShellField(): IPublicModelSettingField {
    return this.designer!.shellModelFactory.createSettingField(this)
  }
}
