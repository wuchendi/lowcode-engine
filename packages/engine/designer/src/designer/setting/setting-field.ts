import { intl } from '@cdlab996/lowcode-engine-core'
import { isJSExpression } from '@cdlab996/lowcode-protocol'
import type {
  CustomView,
  Dispose,
  DynamicSetter,
  FieldConfig,
  FieldExtraProps,
  SetterType,
  SetValueOptions,
  TitleContent,
} from '@cdlab996/lowcode-types'
import {
  isCustomView,
  isDynamicSetter,
  isPlainObject,
} from '@cdlab996/lowcode-utils'
import {
  effect,
  pauseTracking,
  resetTracking,
  shallowRef,
  stop,
} from '@vue/reactivity'
import { SettingPropEntry } from './setting-prop-entry'
import type { ISettingTopEntry } from './setting-top-entry'

function getSettingFieldCollectorKey(
  parent: ISettingTopEntry | ISettingField,
  config: FieldConfig,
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

  private _config: FieldConfig

  parent: ISettingTopEntry | ISettingField

  extraProps: FieldExtraProps

  // ==== dynamic properties ====
  private _title?: TitleContent

  get title() {
    return (
      this._title ||
      (typeof this.name === 'number'
        ? `${intl('Item')} ${this.name}`
        : this.name)
    )
  }

  private _setter?: SetterType | DynamicSetter

  private readonly _expanded = shallowRef(true)

  private _items: Array<ISettingField | CustomView> = []

  constructor(
    parent: ISettingTopEntry | ISettingField,
    config: FieldConfig,
    private settingFieldCollector?: (
      name: string | number,
      field: ISettingField,
    ) => void,
  ) {
    super(parent, config.name, config.type)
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
    this._expanded.value = !extraProps?.defaultCollapsed

    // initial items
    if (items && items.length > 0) {
      this.initItems(items, settingFieldCollector)
    }
    if (this.type !== 'group' && settingFieldCollector && config.name) {
      settingFieldCollector(getSettingFieldCollectorKey(parent, config), this)
    }
  }

  get setter(): SetterType | null {
    if (!this._setter) {
      return null
    }
    if (isDynamicSetter(this._setter)) {
      // What a dynamic setter reads does not re-render the field
      pauseTracking()
      try {
        const shellThis = this.internalToShellField()
        return this._setter.call(shellThis, shellThis!)
      } finally {
        resetTracking()
      }
    }
    return this._setter
  }

  get expanded(): boolean {
    return this._expanded.value
  }

  setExpanded(value: boolean) {
    this._expanded.value = value
  }

  get items(): Array<ISettingField | CustomView> {
    return this._items
  }

  get config(): FieldConfig {
    return this._config
  }

  private initItems(
    items: Array<FieldConfig | CustomView>,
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
  createField(config: FieldConfig): ISettingField {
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
    extraOptions?: SetValueOptions,
  ) {
    if (isHotValue) {
      this.setHotValue(val, extraOptions)
      return
    }
    super.setValue(val, false, false, extraOptions)
  }

  setHotValue(value: any, options?: SetValueOptions) {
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

  onEffect(action: () => void): Dispose {
    const runner = effect(action)
    return () => stop(runner)
  }

  internalToShellField() {
    return this.designer!.shellModelFactory.createSettingField(this)
  }
}

export type ISettingField = SettingField
