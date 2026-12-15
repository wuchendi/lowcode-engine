import { FunctionOutlined, SwapOutlined } from '@ant-design/icons'
import type { Engine } from '@cdlab996/lowcode-engine'
import { EngineContext, intl, Title } from '@cdlab996/lowcode-engine'
import type {
  IPublicApiSetters,
  IPublicModelSettingField,
  IPublicTypeCustomView,
  IPublicTypeDynamicProps,
  IPublicTypeDynamicSetter,
  IPublicTypeSetterConfig,
  IPublicTypeTitleContent,
} from '@cdlab996/lowcode-types'
import {
  isDynamicSetter,
  isJSExpression,
  isSetterConfig,
} from '@cdlab996/lowcode-utils'
import { Dropdown } from 'antd'
import classNames from 'classnames'
import type { ReactNode } from 'react'
import React, { Component } from 'react'
import { clone, kindOf, shownValue } from '../../value'
import { intlNode } from './locale'

import './index.css'

/** Translates the i18n values of setter props. */
function shallowIntl(data: object): Record<string, unknown> {
  return Object.fromEntries(
    Object.entries(data).map(([key, value]) => [key, intl(value as never)]),
  )
}
type SetterType = string | IPublicTypeDynamicSetter | IPublicTypeCustomView

export interface SetterItem {
  name: string
  title: IPublicTypeTitleContent
  setter: SetterType
  props?: object | IPublicTypeDynamicProps
  /** Called with the field and the props the setter gets. */
  condition?: (field: IPublicModelSettingField, props?: object) => boolean
  initialValue?: unknown
  list: boolean
  /** Value types the setter produces (`valueType` of its registration). */
  valueType?: unknown[]
}

type MixedSetterSetters = Array<
  | string
  | IPublicTypeSetterConfig
  | IPublicTypeCustomView
  | IPublicTypeDynamicSetter
>

/** `valueType` of a setter registration (an extension of this package). */
function valueTypeOf(setter: object): unknown[] | undefined {
  return 'valueType' in setter && Array.isArray(setter.valueType)
    ? setter.valueType
    : undefined
}

/**
 * The setters chosen for the fields of a node, by path: state of the UI, not
 * of the schema.
 */
const choices = new WeakMap<object, Map<string, string>>()

function chosenSetter(field: IPublicModelSettingField): string | undefined {
  return field.node
    ? choices.get(field.node)?.get(field.path.join('.'))
    : undefined
}

function rememberSetter(field: IPublicModelSettingField, name: string) {
  const { node } = field
  if (!node) return
  let ofNode = choices.get(node)
  if (!ofNode) choices.set(node, (ofNode = new Map()))
  ofNode.set(field.path.join('.'), name)
}

/** Value types of the setters that register none. */
const VALUE_TYPES: Record<string, unknown[]> = {
  StringSetter: ['string'],
  TextAreaSetter: ['string'],
  ColorSetter: ['string'],
  NumberSetter: ['number'],
  BoolSetter: ['boolean'],
}

/** Whether a setter can represent a value. */
function takes(setter: SetterItem, value: unknown) {
  const kind = kindOf(value)
  if (kind === undefined) return true
  const types = setter.valueType ?? VALUE_TYPES[setter.name]
  if (!types) return kind !== 'JSExpression'
  return types.includes(kind) || (kind === 'boolean' && types.includes('bool'))
}

/** Whether a setter can show a value: a text input also shows numbers. */
function shows(setter: SetterItem, value: unknown) {
  return (
    takes(setter, value) ||
    (typeof value === 'number' && takes(setter, String(value)))
  )
}

/** Whether a setter edits variables only. */
function isVariableItem({ valueType }: SetterItem) {
  return !!valueType?.length && valueType.every((t) => t === 'JSExpression')
}

/** Setters that show what they cannot represent as JSON. */
const JSON_FALLBACK = ['ArraySetter', 'ObjectSetter', 'JsonSetter']

interface VariableSetter {
  isPopup?: boolean
  show(params: { prop: unknown; engine: Engine }): void
}

/** The registered VariableSetter, when it is a popup. */
function popupVariableSetter(
  registry: IPublicApiSetters,
): VariableSetter | undefined {
  const component = registry.getSetter('VariableSetter')?.component as
    | Partial<VariableSetter>
    | undefined
  return component?.isPopup && component.show
    ? (component as VariableSetter)
    : undefined
}

function nomalizeSetters(
  registry: IPublicApiSetters,
  setters?: MixedSetterSetters,
): SetterItem[] {
  if (!setters) {
    const normalized: SetterItem[] = []
    registry.getSettersMap().forEach((setter, name) => {
      // CIconSetter takes any string, or none: only a meta can ask for icons
      if (name === 'MixedSetter' || name === 'CIconSetter') {
        return
      }
      normalized.push({
        name,
        title: setter.title || name,
        setter: name,
        condition: setter.condition,
        initialValue: setter.initialValue,
        list: setter.recommend || false,
        valueType: valueTypeOf(setter),
      })
    })

    return normalized
  }
  const names: string[] = []
  function generateName(n: string) {
    let idx = 1
    let got = n
    while (names.indexOf(got) > -1) {
      got = `${n}:${idx++}`
    }
    names.push(got)
    return got
  }
  const formattedSetters = setters.map((setter) => {
    const config: Omit<SetterItem, 'name' | 'title'> & {
      name?: string
      title?: IPublicTypeTitleContent
    } = isSetterConfig(setter)
      ? {
          setter: setter.componentName,
          props: setter.props,
          condition: setter.condition,
          initialValue: setter.initialValue,
          title: setter.title,
          valueType: setter.valueType,
          list: true,
        }
      : { setter, list: true }
    if (typeof config.setter === 'string') {
      config.name = config.setter
      names.push(config.name)
      const info = registry.getSetter(config.setter)
      if (!config.title) {
        config.title = info?.title || config.setter
      }
      if (!config.valueType && info) {
        config.valueType = valueTypeOf(info)
      }
      if (!config.condition) {
        config.condition = info?.condition
      }
      if (!config.initialValue) {
        config.initialValue = info?.initialValue
      }
    } else {
      const { displayName, name } = config.setter as {
        displayName?: string
        name?: string
      }
      config.name = generateName(displayName || name || 'CustomSetter')
      if (!config.title) {
        config.title = config.name
      }
    }
    return config as SetterItem
  })
  const hasComplexSetter = formattedSetters.some(
    (item) => item.setter === 'ArraySetter' || item.setter === 'ObjectSetter',
  )
  return formattedSetters.map((item) => {
    if (item.setter === 'VariableSetter' && hasComplexSetter) {
      item.setter = 'ExpressionSetter'
      item.name = 'ExpressionSetter'
    }
    return item
  })
}

interface MixedSetterState {
  /** Name of the chosen setter. */
  used?: string
  /** JSON of the value the chosen setter was chosen over but cannot take. */
  held?: string
}

interface MixedSetterProps {
  field: IPublicModelSettingField
  setters?: MixedSetterSetters
  onSetterChange?: (field: IPublicModelSettingField, name: string) => void
  onChange?: (val: unknown) => void
  value?: unknown
  className?: string
}

export default class MixedSetter extends Component<
  MixedSetterProps,
  MixedSetterState
> {
  static contextType = EngineContext

  declare context: Engine

  private fromMixedSetterSelect = false

  private readonly setters: ReturnType<typeof nomalizeSetters>

  // set name ,used in setting Transducer
  static displayName = 'MixedSetter'

  state: MixedSetterState = { used: chosenSetter(this.props.field) }

  constructor(props: MixedSetterProps, context: Engine) {
    super(props, context)
    this.setters = nomalizeSetters(context.setters, props.setters)
  }

  /** Whether the chosen setter still shows the value it was chosen over. */
  private get isHeld() {
    const { held } = this.state
    return (
      held !== undefined &&
      held === JSON.stringify(shownValue(this.props.field))
    )
  }

  private getCurrentSetter() {
    const { field } = this.props
    const { used } = this.state
    const value = shownValue(field)
    const chosen = this.setters.find((setter) => setter.name === used)
    if (
      chosen &&
      (this.isHeld || field.getValue() === undefined || takes(chosen, value))
    ) {
      return chosen
    }
    return (
      this.setters.find(({ condition, props }) =>
        condition?.(
          // it reads the value to show
          Object.create(field, { getValue: { value: () => value } }),
          typeof props === 'function' ? props(field) : props,
        ),
      ) ||
      chosen ||
      this.setters.find(
        (setter) => !setter.condition && shows(setter, value),
      ) ||
      this.setters.find((setter) => !setter.condition) ||
      this.setters[0]
    )
  }

  // A popup VariableSetter replaces the inline setter switch.
  private get hasVariableSetter() {
    return this.setters.some((item) => item.name === 'VariableSetter')
  }

  /**
   * Switches to a setter. The value is written only to bind it to a variable
   * (which keeps it as `mock`), to restore it from one, to turn a text into a
   * slot, or to give a field without a value its initial one. A value that
   * the setter cannot represent stays until the user edits it.
   */
  private useSetter = (name: string, usedName: string) => {
    if (name === usedName) return
    const { field, onChange } = this.props
    const target = this.setters.find((item) => item.name === name)
    if (!target) return

    if (name === 'VariableSetter') {
      const setterComponent = popupVariableSetter(this.context.setters)
      if (setterComponent) {
        setterComponent.show({ prop: field, engine: this.context })
        return
      }
    }
    this.fromMixedSetterSelect = true

    let value = field.getValue()
    if (isVariableItem(target)) {
      if (value != null) field.setUseVariable(true)
    } else {
      if (isJSExpression(value)) {
        const { mock } = value as { mock?: unknown }
        if (mock != null || !value.value?.trim()) {
          value = mock
          field.setValue(value)
        }
      }
      if (value === undefined) value = field.getDefaultValue()
      if (
        value == null ||
        (typeof value === 'string' &&
          target.valueType?.includes('JSSlot') &&
          !takes(target, value))
      ) {
        const initial = this.initialOf(target, value)
        if (initial !== undefined) onChange?.(initial)
      }
    }

    value = shownValue(field)
    this.setState({
      used: name,
      held: takes(target, value) ? undefined : JSON.stringify(value),
    })
    rememberSetter(field, name)
  }

  private initialOf({ initialValue }: SetterItem, value?: unknown) {
    return typeof initialValue === 'function'
      ? initialValue(this.props.field, value)
      : clone(initialValue)
  }

  private shell: HTMLDivElement | null = null

  private checkIsBlockField() {
    if (this.shell) {
      const setter = this.shell.firstElementChild
      if (setter && setter.classList.contains('lc-block-setter')) {
        this.shell.classList.add('lc-block-setter')
      } else {
        this.shell.classList.remove('lc-block-setter')
      }
    }
  }

  componentDidUpdate() {
    this.checkIsBlockField()
  }

  componentDidMount() {
    this.checkIsBlockField()
  }

  private renderCurrentSetter(currentSetter?: SetterItem, extraProps?: object) {
    const { className, field, setters, onSetterChange, ...restProps } =
      this.props
    if (!currentSetter) {
      // TODO: use intl
      if (restProps.value == null) {
        return <span>NullValue</span>
      } else {
        return <span>InvalidValue</span>
      }
    }
    const { setter, props } = currentSetter
    let setterType: ReturnType<IPublicTypeDynamicSetter> | SetterType
    let dynamicProps: object = {}
    if (isDynamicSetter(setter)) {
      setterType = setter.call(field, field)
      // { componentName: string; props: object }
      if (isSetterConfig(setterType)) {
        dynamicProps = setterType.props || {}
        setterType = setterType.componentName
      }
    } else {
      setterType = setter
    }
    const setterProps = typeof props === 'function' ? props(field) : props || {}

    return this.context.setters.createSetterContent(setterType, {
      fromMixedSetterSelect: this.fromMixedSetterSelect,
      ...shallowIntl(setterProps),
      field,
      ...restProps,
      ...extraProps,
      // Kept in the schema, but nothing this setter could show
      ...((this.isHeld || !shows(currentSetter, restProps.value)) &&
      currentSetter.name === this.state.used &&
      !JSON_FALLBACK.includes(currentSetter.name)
        ? { value: undefined }
        : undefined),
      ...dynamicProps,
      onChange: (value: unknown) => {
        // An input emptied by the user stays, whatever the default is
        if (value === undefined && currentSetter.name in VALUE_TYPES) {
          this.setState({ used: currentSetter.name })
        }
        restProps.onChange?.(value)
      },
      onInitial: () => {
        restProps.onChange?.(this.initialOf(currentSetter))
      },
    })
  }

  private contentsFromPolyfill(setterComponent: VariableSetter) {
    const { field } = this.props

    const n = this.setters.length

    let setterContent: ReactNode
    let actions: ReactNode
    if (n < 3) {
      const tipContent = field.isUseVariable()
        ? intlNode('Binded: {expr}', { expr: field.getValue()?.value })
        : intlNode('Variable Binding')
      if (n === 1) {
        // =1: show <the bound value, click calls VariableSetter.show> in place; icon highlight -> isUseVaiable; click calls VariableSetter.show
        setterContent = (
          <a
            onClick={() => {
              setterComponent.show({ prop: field, engine: this.context })
            }}
          >
            {tipContent}
          </a>
        )
      } else {
        // =2: show the other setter in place, icon highlighted; click calls VariableSetter.show
        // FIXME! use variable placeholder setter

        const otherSetter = this.setters.find(
          (item) => item.name !== 'VariableSetter',
        )!
        setterContent = this.renderCurrentSetter(otherSetter, {
          value: field.isUseVariable()
            ? field.getMockOrValue()
            : shownValue(field),
        })
      }
      actions = (
        <Title
          className={field.isUseVariable() ? 'variable-binded' : ''}
          title={{
            icon: <FunctionOutlined style={{ fontSize: 16 }} />,
            tip: tipContent,
          }}
          onClick={() => {
            setterComponent.show({ prop: field, engine: this.context })
          }}
        />
      )
    } else {
      // >=3: show the current setter <the bound value, click calls VariableSetter.show> in place; the icon tip shows the bound value; click shows the setter switcher, clicking another setter switches to it, clicking Variable Setter -> VariableSetter.show
      const currentSetter =
        field.isUseVariable() && !this.isHeld
          ? this.setters.find((item) => item.name === 'VariableSetter')
          : this.getCurrentSetter()
      if (currentSetter?.name === 'VariableSetter') {
        setterContent = (
          <a
            onClick={() => {
              setterComponent.show({ prop: field, engine: this.context })
            }}
          >
            {intlNode('Binded: {expr}', {
              expr: field.getValue()?.value ?? '-',
            })}
          </a>
        )
      } else {
        setterContent = this.renderCurrentSetter(currentSetter)
      }
      actions = this.renderSwitchAction(currentSetter)
    }

    return {
      setterContent,
      actions,
    }
  }

  private renderSwitchAction(currentSetter?: SetterItem) {
    const usedName = currentSetter?.name || this.state.used
    const triggerNode = (
      <Title
        title={{
          tip: intlNode('Switch Setter'),
          // FIXME: got a beautiful icon
          icon: <SwapOutlined style={{ fontSize: 16 }} />,
        }}
        className="lc-switch-trigger"
      />
    )
    return (
      <Dropdown
        trigger={['click']}
        placement="bottomRight"
        menu={{
          selectable: true,
          selectedKeys: usedName ? [usedName] : [],
          onClick: ({ key }) => this.useSetter(key, usedName ?? ''),
          items: this.setters
            .filter((setter) => setter.list || setter.name === usedName)
            .map((setter) => ({
              key: setter.name,
              label: <Title title={setter.title} />,
            })),
        }}
      >
        <span>{triggerNode}</span>
      </Dropdown>
    )
  }

  render() {
    const { className } = this.props
    let contents:
      | {
          setterContent: ReactNode
          actions: ReactNode
        }
      | undefined

    if (this.hasVariableSetter) {
      const setterComponent = popupVariableSetter(this.context.setters)
      if (setterComponent) {
        contents = this.contentsFromPolyfill(setterComponent)
      }
    }
    if (!contents) {
      const currentSetter = this.getCurrentSetter()
      contents = {
        setterContent: this.renderCurrentSetter(currentSetter),
        actions: this.renderSwitchAction(currentSetter),
      }
    }

    return (
      <div
        ref={(shell) => {
          this.shell = shell
        }}
        className={classNames('lc-setter-mixed', className)}
      >
        {contents.setterContent}
        <div className="lc-setter-actions">{contents.actions}</div>
      </div>
    )
  }
}
