import type { SettingField as InnerSettingField } from '@cdlab996/lowcode-designer'
import type {
  CompositeValue,
  CustomView,
  Dispose,
  DocumentNode,
  FieldConfig,
  FieldExtraProps,
  ComponentMeta as PublicComponentMeta,
  SettingField as PublicSettingField,
  SettingTopEntry as PublicSettingTopEntry,
  SetterType,
  SetValueOptions,
} from '@cdlab996/lowcode-types'
import { isCustomView } from '@cdlab996/lowcode-utils'
import { settingFieldSymbol } from '../symbols'
import { ComponentMeta as ShellComponentMeta } from './component-meta'
import { Node as ShellNode } from './node'
import {
  SettingTopEntry,
  SettingTopEntry as ShellSettingTopEntry,
} from './setting-top-entry'

export class SettingField implements PublicSettingField {
  private readonly [settingFieldSymbol]: InnerSettingField

  constructor(prop: InnerSettingField) {
    this[settingFieldSymbol] = prop
  }

  static create(prop: InnerSettingField): PublicSettingField {
    return new SettingField(prop)
  }

  /**
   * isGroup of the setting field
   */
  get isGroup(): boolean {
    return this[settingFieldSymbol].isGroup
  }

  /**
   * id of the setting field
   */
  get id(): string {
    return this[settingFieldSymbol].id
  }

  /**
   * name of the setting field
   */
  get name(): string | number | undefined {
    return this[settingFieldSymbol].name
  }

  /**
   * key of the setting field
   */
  get key(): string | number | undefined {
    return this[settingFieldSymbol].getKey()
  }

  /**
   * path of the setting field
   */
  get path(): any[] {
    return this[settingFieldSymbol].path
  }

  /**
   * title of the setting field
   */
  get title(): any {
    return this[settingFieldSymbol].title
  }

  /**
   * setter of the setting field
   */
  get setter(): SetterType | null {
    return this[settingFieldSymbol].setter
  }

  /**
   * expanded of the setting field
   */
  get expanded(): boolean {
    return this[settingFieldSymbol].expanded
  }

  /**
   * extraProps of the setting field
   */
  get extraProps(): FieldExtraProps {
    return this[settingFieldSymbol].extraProps
  }

  /**
   * The node of the setting field
   */
  get node(): DocumentNode | null {
    return ShellNode.create(this[settingFieldSymbol].getNode())
  }

  /**
   * The parent setting field
   */
  get parent(): PublicSettingField | PublicSettingTopEntry {
    const { parent } = this[settingFieldSymbol]
    if ('isSettingField' in parent) {
      return SettingField.create(parent)
    }

    return SettingTopEntry.create(parent)
  }

  /**
   * The top-level setting entry
   */
  get top(): PublicSettingTopEntry {
    return ShellSettingTopEntry.create(this[settingFieldSymbol].top)
  }

  /**
   * componentMeta
   */
  get componentMeta(): PublicComponentMeta | null {
    return ShellComponentMeta.create(this[settingFieldSymbol].componentMeta)
  }

  /**
   * items of the setting field
   */
  get items(): Array<PublicSettingField | CustomView> {
    return this[settingFieldSymbol].items?.map((item) => {
      if (isCustomView(item)) {
        return item
      }
      return item.internalToShellField()
    })
  }

  /**
   * Set the key
   * @param key
   */
  setKey(key: string | number): void {
    this[settingFieldSymbol].setKey(key)
  }

  /**
   * Set the value
   * @param val value
   */
  setValue(val: CompositeValue, extraOptions?: SetValueOptions): void {
    this[settingFieldSymbol].setValue(val, false, false, extraOptions)
  }

  /**
   * Set the value of a child prop
   * @param propName child prop name
   * @param value value
   */
  setPropValue(propName: string | number, value: any): void {
    this[settingFieldSymbol].setPropValue(propName, value)
  }

  /**
   * Clear the given prop value
   * @param propName
   */
  clearPropValue(propName: string | number): void {
    this[settingFieldSymbol].clearPropValue(propName)
  }

  /**
   * Get the configured default value
   * @returns
   */
  getDefaultValue(): any {
    return this[settingFieldSymbol].getDefaultValue()
  }

  /**
   * Get the value
   * @returns
   */
  getValue(): any {
    return this[settingFieldSymbol].getValue()
  }

  /**
   * Get the value of a child prop
   * @param propName child prop name
   * @returns
   */
  getPropValue(propName: string | number): any {
    return this[settingFieldSymbol].getPropValue(propName)
  }

  /**
   * Get the value of a top-level extra prop
   */
  getExtraPropValue(propName: string): any {
    return this[settingFieldSymbol].getExtraPropValue(propName)
  }

  /**
   * Set the value of a top-level extra prop
   */
  setExtraPropValue(propName: string, value: any): void {
    this[settingFieldSymbol].setExtraPropValue(propName, value)
  }

  /**
   * Whether a variable is bound
   * @returns
   */
  isUseVariable(): boolean {
    return this[settingFieldSymbol].isUseVariable()
  }

  /**
   * Set the bound variable
   * @param flag
   */
  setUseVariable(flag: boolean): void {
    this[settingFieldSymbol].setUseVariable(flag)
  }

  /**
   * Create a setting field instance
   * @param config
   * @returns
   */
  createField(config: FieldConfig): PublicSettingField {
    return SettingField.create(this[settingFieldSymbol].createField(config))
  }

  /**
   * Get the value; returns the mock for a variable
   * @returns
   */
  getMockOrValue(): any {
    return this[settingFieldSymbol].getMockOrValue()
  }

  /**
   * Purge this field instance
   */
  purge(): void {
    this[settingFieldSymbol].purge()
  }

  /**
   * Remove this field instance
   */
  remove(): void {
    this[settingFieldSymbol].remove()
  }

  /**
   * Set up autorun
   * @param action
   * @returns
   */
  onEffect(action: () => void): Dispose {
    return this[settingFieldSymbol].onEffect(action)
  }

  /**
   * Return the shell model; tolerates fields that are already shell fields
   * @returns
   */
  internalToShellField() {
    return this
  }
}
