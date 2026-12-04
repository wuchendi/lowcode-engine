import type {
  IPublicTypeCompositeValue,
  IPublicTypeCustomView,
  IPublicTypeDisposable,
  IPublicTypeFieldConfig,
  IPublicTypeFieldExtraProps,
  IPublicTypeSetterType,
  IPublicTypeSetValueOptions,
} from '../type'
import type {
  IPublicModelComponentMeta,
  IPublicModelNode,
  IPublicModelSettingTopEntry,
} from './'

export interface IBaseModelSettingField<
  SettingTopEntry,
  SettingField,
  ComponentMeta,
  Node,
> {
  /**
   * Get the parent setting field
   */
  readonly parent: SettingTopEntry | SettingField

  /**
   * Get isGroup of the setting field
   */
  get isGroup(): boolean

  /**
   * Get the id of the setting field
   */
  get id(): string

  /**
   * Get the name of the setting field
   */
  get name(): string | number | undefined

  /**
   * Get the key of the setting field
   */
  get key(): string | number | undefined

  /**
   * Get the path of the setting field
   */
  get path(): (string | number)[]

  /**
   * Get the title of the setting field
   */
  get title(): string

  /**
   * Get the setter of the setting field
   */
  get setter(): IPublicTypeSetterType | null

  /**
   * Get expanded of the setting field
   */
  get expanded(): boolean

  /**
   * Get extraProps of the setting field
   */
  get extraProps(): IPublicTypeFieldExtraProps

  get props(): SettingTopEntry

  /**
   * Get the node instance of the setting field
   */
  get node(): Node | null

  /**
   * Get the top-level setting entry
   */
  get top(): SettingTopEntry

  /**
   * Whether this is a SettingField instance
   */
  get isSettingField(): boolean

  /**
   * componentMeta
   */
  get componentMeta(): ComponentMeta | null

  /**
   * Get the items of the setting field
   */
  get items(): Array<SettingField | IPublicTypeCustomView>

  /**
   * Set the key
   * @param key
   */
  setKey(key: string | number): void

  /**
   * Set the value
   * @param val value
   */
  setValue(
    val: IPublicTypeCompositeValue,
    extraOptions?: IPublicTypeSetValueOptions,
  ): void

  /**
   * Set the value of a child prop
   * @param propName child prop name
   * @param value value
   */
  setPropValue(propName: string | number, value: any): void

  /**
   * Clear the value of the given prop
   * @param propName
   */
  clearPropValue(propName: string | number): void

  /**
   * Get the configured default value
   * @returns
   */
  getDefaultValue(): any

  /**
   * Get the value
   * @returns
   */
  getValue(): any

  /**
   * Get the value of a child prop
   * @param propName child prop name
   * @returns
   */
  getPropValue(propName: string | number): any

  /**
   * Get the value of a top-level extra prop
   */
  getExtraPropValue(propName: string): any

  /**
   * Set the value of a top-level extra prop
   */
  setExtraPropValue(propName: string, value: any): void

  /**
   * Get the props of the setting entry
   * @returns
   */
  getProps(): SettingTopEntry

  /**
   * Whether a variable is bound
   * @returns
   */
  isUseVariable(): boolean

  /**
   * Set whether a variable is bound
   * @param flag
   */
  setUseVariable(flag: boolean): void

  /**
   * Create a setting field instance
   * @param config
   * @returns
   */
  createField(config: IPublicTypeFieldConfig): SettingField

  /**
   * Get the value; returns the mock value when bound to a variable
   * @returns
   */
  getMockOrValue(): any

  /**
   * Destroy this field instance
   */
  purge(): void

  /**
   * Remove this field instance
   */
  remove(): void

  /**
   * Set up an autorun
   * @param action
   * @returns
   */
  onEffect(action: () => void): IPublicTypeDisposable
}

export interface IPublicModelSettingField
  extends IBaseModelSettingField<
    IPublicModelSettingTopEntry,
    IPublicModelSettingField,
    IPublicModelComponentMeta,
    IPublicModelNode
  > {}
