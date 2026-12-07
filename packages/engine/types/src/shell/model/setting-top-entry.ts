import type { IPublicModelNode, IPublicModelSettingField } from './'

export interface IPublicModelSettingTopEntry<
  Node = IPublicModelNode,
  SettingField = IPublicModelSettingField,
> {
  /**
   * Get the node instance this entry belongs to
   */
  get node(): Node | null

  /**
   * Get a child prop object
   * @param propName
   * @returns
   */
  get(propName: string | number): SettingField | null

  /**
   * Get the value of the given propName
   * @param propName
   * @returns
   */
  getPropValue(propName: string | number): any

  /**
   * Set the value of the given propName
   * @param propName
   * @param value
   */
  setPropValue(propName: string | number, value: any): void

  /**
   * Clear the value of the given propName
   * @param propName
   */
  clearPropValue(propName: string | number): void
}
