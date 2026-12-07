import type { ISettingField } from '@cdlab996/lowcode-designer'
import type {
  IPublicModelComponentMeta,
  IPublicModelNode,
  IPublicModelSettingField,
  IPublicModelSettingTopEntry,
  IPublicTypeCompositeValue,
  IPublicTypeCustomView,
  IPublicTypeDisposable,
  IPublicTypeFieldConfig,
  IPublicTypeFieldExtraProps,
  IPublicTypeSetterType,
  IPublicTypeSetValueOptions,
} from '@cdlab996/lowcode-types'
import { isCustomView } from '@cdlab996/lowcode-utils'
import { settingFieldSymbol } from '../symbols'
import { ComponentMeta as ShellComponentMeta } from './component-meta'
import { Node as ShellNode } from './node'
import {
  SettingTopEntry,
  SettingTopEntry as ShellSettingTopEntry,
} from './setting-top-entry'

export class SettingField implements IPublicModelSettingField {
  private readonly [settingFieldSymbol]: ISettingField

  constructor(prop: ISettingField) {
    this[settingFieldSymbol] = prop
  }

  static create(prop: ISettingField): IPublicModelSettingField {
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
  get setter(): IPublicTypeSetterType | null {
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
  get extraProps(): IPublicTypeFieldExtraProps {
    return this[settingFieldSymbol].extraProps
  }

  get props(): IPublicModelSettingTopEntry {
    return ShellSettingTopEntry.create(this[settingFieldSymbol].props)
  }

  /**
   * The node of the setting field
   */
  get node(): IPublicModelNode | null {
    return ShellNode.create(this[settingFieldSymbol].getNode())
  }

  /**
   * The parent setting field
   */
  get parent(): IPublicModelSettingField | IPublicModelSettingTopEntry {
    const { parent } = this[settingFieldSymbol]
    if ('isSettingField' in parent) {
      return SettingField.create(parent)
    }

    return SettingTopEntry.create(parent)
  }

  /**
   * The top-level setting entry
   */
  get top(): IPublicModelSettingTopEntry {
    return ShellSettingTopEntry.create(this[settingFieldSymbol].top)
  }

  /**
   * Whether this is a SettingField instance
   */
  get isSettingField(): boolean {
    return this[settingFieldSymbol].isSettingField
  }

  /**
   * componentMeta
   */
  get componentMeta(): IPublicModelComponentMeta | null {
    return ShellComponentMeta.create(this[settingFieldSymbol].componentMeta)
  }

  /**
   * items of the setting field
   */
  get items(): Array<IPublicModelSettingField | IPublicTypeCustomView> {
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
  setValue(
    val: IPublicTypeCompositeValue,
    extraOptions?: IPublicTypeSetValueOptions,
  ): void {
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
   * Get the setting entry
   * @returns
   */
  getProps(): IPublicModelSettingTopEntry {
    return ShellSettingTopEntry.create(this[settingFieldSymbol].getProps())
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
  createField(config: IPublicTypeFieldConfig): IPublicModelSettingField {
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
  onEffect(action: () => void): IPublicTypeDisposable {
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
