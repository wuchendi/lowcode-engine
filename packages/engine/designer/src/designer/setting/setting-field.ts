import {
  action,
  computed,
  intl,
  makeObservable,
  observableRef,
  untracked,
} from '@cdlab996/lowcode-editor-core'
import type {
  IPublicTypeCustomView,
  IPublicTypeDisposable,
  IPublicTypeDynamicSetter,
  IPublicTypeFieldConfig,
  IPublicTypeFieldExtraProps,
  IPublicTypeSetterType,
  IPublicTypeSetValueOptions,
  IPublicTypeTitleContent,
} from '@cdlab996/lowcode-types'
import {
  isCustomView,
  isDynamicSetter,
  isJSExpression,
  isPlainObject,
} from '@cdlab996/lowcode-utils'
import { SettingPropEntry } from './setting-prop-entry'
import type { ISettingTopEntry } from './setting-top-entry'

function getSettingFieldCollectorKey(
  parent: ISettingTopEntry | ISettingField,
  config: IPublicTypeFieldConfig,
) {
  let cur = parent
  const path = [config.name]
  while (cur !== parent.top) {
    if (cur instanceof SettingField && cur.type !== 'group') {
      path.unshift(cur.name)
    }
    cur = cur.parent
  }
  return path.join('.')
}

const isField = (
  entry: ISettingTopEntry | ISettingField,
): entry is ISettingField => entry instanceof SettingField

const isStructure = (value: unknown): value is Record<string | number, any> =>
  Array.isArray(value) || isPlainObject(value)

export class SettingField extends SettingPropEntry {
  readonly isSettingField = true

  readonly isRequired: boolean

  private _config: IPublicTypeFieldConfig

  parent: ISettingTopEntry | ISettingField

  extraProps: IPublicTypeFieldExtraProps

  // ==== dynamic properties ====
  private _title?: IPublicTypeTitleContent

  get title() {
    return (
      this._title ||
      (typeof this.name === 'number'
        ? `${intl('Item')} ${this.name}`
        : this.name)
    )
  }

  private _setter?: IPublicTypeSetterType | IPublicTypeDynamicSetter

  private _expanded = true

  private _items: Array<ISettingField | IPublicTypeCustomView> = []

  constructor(
    parent: ISettingTopEntry | ISettingField,
    config: IPublicTypeFieldConfig,
    private settingFieldCollector?: (
      name: string | number,
      field: ISettingField,
    ) => void,
  ) {
    super(parent, config.name, config.type)
    makeObservable<this, '_expanded'>(this, {
      _expanded: observableRef,
      setter: computed,
      setValue: action,
      setHotValue: action,
    })
    const { title, items, setter, extraProps, ...rest } = config
    this.parent = parent
    this._config = config
    this._title = title
    this._setter = setter
    this.extraProps = {
      ...rest,
      ...extraProps,
    }
    this.isRequired = config.isRequired || (setter as any)?.isRequired
    this._expanded = !extraProps?.defaultCollapsed

    // initial items
    if (items && items.length > 0) {
      this.initItems(items, settingFieldCollector)
    }
    if (this.type !== 'group' && settingFieldCollector && config.name) {
      settingFieldCollector(getSettingFieldCollectorKey(parent, config), this)
    }
  }

  get setter(): IPublicTypeSetterType | null {
    if (!this._setter) {
      return null
    }
    if (isDynamicSetter(this._setter)) {
      return untracked(() => {
        const shellThis = this.internalToShellField()
        return (this._setter as IPublicTypeDynamicSetter)?.call(
          shellThis,
          shellThis!,
        )
      })
    }
    return this._setter
  }

  get expanded(): boolean {
    return this._expanded
  }

  setExpanded(value: boolean) {
    this._expanded = value
  }

  get items(): Array<ISettingField | IPublicTypeCustomView> {
    return this._items
  }

  get config(): IPublicTypeFieldConfig {
    return this._config
  }

  private initItems(
    items: Array<IPublicTypeFieldConfig | IPublicTypeCustomView>,
    settingFieldCollector?: {
      (name: string | number, field: ISettingField): void
      (name: string, field: ISettingField): void
    },
  ) {
    this._items = items.map((item) => {
      if (isCustomView(item)) {
        return item
      }
      return new SettingField(this, item, settingFieldCollector)
    })
  }

  private disposeItems() {
    this._items.forEach((item) => item instanceof SettingField && item.purge())
    this._items = []
  }

  // Create child setting items, usually for object/array data
  createField(config: IPublicTypeFieldConfig): ISettingField {
    this.settingFieldCollector?.(
      getSettingFieldCollectorKey(this.parent, config),
      this,
    )
    return new SettingField(this, config, this.settingFieldCollector)
  }

  purge() {
    this.disposeItems()
  }

  /**
   * What the field shows while it has no value: its part of the default its
   * parent shows, or its own default. A function makes up a value to write,
   * which nothing has before.
   */
  getDefaultValue(): any {
    let { parent } = this
    while (isField(parent) && parent.isGroup) parent = parent.parent
    if (isField(parent) && this.name != null) {
      const value = parent.getValue()
      const shown = value === undefined ? parent.getDefaultValue() : undefined
      if (isStructure(shown) && shown[this.name] !== undefined) {
        return shown[this.name]
      }
    }
    const value = super.getDefaultValue()
    return typeof value === 'function' ? undefined : value
  }

  /**
   * Writes the object or list this field shows by default, as a part of it is
   * about to be edited: the rest of what is shown stays.
   */
  private keepShownDefault() {
    if (isField(this.parent)) this.parent.keepShownDefault()
    if (this.isGroup) return
    const value = this.getDefaultValue()
    if (!isStructure(value)) return
    const path = this.path.join('.')
    for (const node of this.nodes) {
      if (node.getPropValue(path) === undefined) node.setPropValue(path, value)
    }
  }

  setPropValue(propName: string | number, value: any) {
    this.keepShownDefault()
    super.setPropValue(propName, value)
  }

  clearPropValue(propName: string | number) {
    this.keepShownDefault()
    super.clearPropValue(propName)
  }

  setValue(
    val: any,
    isHotValue?: boolean,
    force?: boolean,
    extraOptions?: IPublicTypeSetValueOptions,
  ) {
    if (isHotValue) {
      this.setHotValue(val, extraOptions)
      return
    }
    super.setValue(val, false, false, extraOptions)
  }

  setHotValue(value: any, options?: IPublicTypeSetValueOptions) {
    if (options) {
      options.fromSetHotValue = true
    } else {
      options = { fromSetHotValue: true }
    }
    if (this.isUseVariable()) {
      const oldValue = this.getValue()
      if (isJSExpression(value)) {
        this.setValue(
          {
            type: 'JSExpression',
            value: value.value,
            mock: oldValue.mock,
          },
          false,
          false,
          options,
        )
      } else {
        this.setValue(
          {
            type: 'JSExpression',
            value: oldValue.value,
            mock: value,
          },
          false,
          false,
          options,
        )
      }
    } else {
      this.setValue(value, false, false, options)
    }

    // dirty fix list setter
    if (Array.isArray(value) && value[0] && value[0].__sid__) {
      return
    }

    this.valueChange(options)
  }

  onEffect(action: () => void): IPublicTypeDisposable {
    return this.designer!.autorun(action)
  }

  internalToShellField() {
    return this.designer!.shellModelFactory.createSettingField(this)
  }
}

export type ISettingField = SettingField
