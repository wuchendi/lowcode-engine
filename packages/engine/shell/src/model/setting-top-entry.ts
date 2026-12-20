import type { SettingTopEntry as InnerSettingTopEntry } from '@cdlab996/lowcode-designer'
import type {
  DocumentNode,
  SettingField as PublicSettingField,
  SettingTopEntry as PublicSettingTopEntry,
} from '@cdlab996/lowcode-types'
import { settingTopEntrySymbol } from '../symbols'
import { Node as ShellNode } from './node'
import { SettingField } from './setting-field'

export class SettingTopEntry implements PublicSettingTopEntry {
  private readonly [settingTopEntrySymbol]: InnerSettingTopEntry

  constructor(prop: InnerSettingTopEntry) {
    this[settingTopEntrySymbol] = prop
  }

  static create(prop: InnerSettingTopEntry): PublicSettingTopEntry {
    return new SettingTopEntry(prop)
  }

  /**
   * The node this entry belongs to
   */
  get node(): DocumentNode | null {
    return ShellNode.create(this[settingTopEntrySymbol].getNode())
  }

  /**
   * Get the child prop object
   * @param propName
   * @returns
   */
  get(propName: string | number): PublicSettingField {
    return SettingField.create(this[settingTopEntrySymbol].get(propName)!)
  }

  /**
   * Get the value of the given propName
   * @param propName
   * @returns
   */
  getPropValue(propName: string | number): any {
    return this[settingTopEntrySymbol].getPropValue(propName)
  }

  /**
   * Set the value of the given propName
   * @param propName
   * @param value
   */
  setPropValue(propName: string | number, value: any): void {
    this[settingTopEntrySymbol].setPropValue(propName, value)
  }

  clearPropValue(propName: string | number) {
    this[settingTopEntrySymbol].clearPropValue(propName)
  }
}
