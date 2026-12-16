import { FunctionOutlined, SwapOutlined } from '@ant-design/icons'
import type { Engine } from '@cdlab996/lowcode-engine'
import {
  defineSetter,
  EngineContext,
  intl,
  Title,
} from '@cdlab996/lowcode-engine'
import type {
  IPublicApiSetters,
  IPublicModelSettingField,
  IPublicTypeCustomView,
  IPublicTypeDynamicProps,
  IPublicTypeDynamicSetter,
  IPublicTypeSetterConfig,
  IPublicTypeTitleContent,
  Setter,
  SetterProps,
} from '@cdlab996/lowcode-types'
import {
  isDynamicSetter,
  isJSExpression,
  isSetterConfig,
} from '@cdlab996/lowcode-utils'
import { Dropdown } from 'antd'
import type { ReactNode } from 'react'
import React, { Component } from 'react'
import { clone, isLiteral, kindOf, shownValue } from '../../value'
import { intlNode } from './locale'

import './index.css'

/** Translates the i18n values of setter props. */
function shallowIntl(data: object): Record<string, unknown> {
  return Object.fromEntries(
    Object.entries(data).map(([key, value]) => [key, intl(value as never)]),
  )
}
type SetterType = string | IPublicTypeDynamicSetter | IPublicTypeCustomView

interface SetterItem {
  name: string
  title: IPublicTypeTitleContent
  setter: SetterType
  props?: object | IPublicTypeDynamicProps
  /** Of the meta, in place of `accepts` */
  condition?: (field: IPublicModelSettingField) => boolean
  accepts?: Setter['accepts']
  initialValue?: unknown
  list: boolean
  /** What it can show and write */
  valueTypes?: unknown[]
}

type MixedSetterSetters = Array<
  | string
  | IPublicTypeSetterConfig
  | IPublicTypeCustomView
  | IPublicTypeDynamicSetter
>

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

/** Whether a setter can represent a value. */
function takes(setter: SetterItem, value: unknown) {
  const kind = kindOf(value)
  if (kind === undefined) return true
  const types = setter.valueTypes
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
function isVariableItem({ valueTypes }: SetterItem) {
  return !!valueTypes?.length && valueTypes.every((t) => t === 'JSExpression')
}

/** Setters that show what they cannot represent as JSON. */
const JSON_FALLBACK = ['ArraySetter', 'ObjectSetter', 'JsonSetter']

function nomalizeSetters(
  registry: IPublicApiSetters,
  setters?: MixedSetterSetters,
): SetterItem[] {
  if (!setters) {
    return (
      registry
        .getAll()
        // CIconSetter takes any string, or none: only a meta can ask for icons
        .filter(({ name }) => name !== 'MixedSetter' && name !== 'CIconSetter')
        .map((setter) => ({
          name: setter.name,
          title: setter.title || setter.name,
          setter: setter.name,
          accepts: setter.accepts,
          initialValue: setter.initialValue,
          list: setter.recommend || false,
          valueTypes: setter.valueTypes,
        }))
    )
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
          valueTypes: setter.valueType,
          list: true,
        }
      : { setter, list: true }
    if (typeof config.setter === 'string') {
      config.name = config.setter
      names.push(config.name)
      const info = registry.get(config.setter)
      if (!config.title) {
        config.title = info?.title || config.setter
      }
      config.valueTypes ??= info?.valueTypes
      if (!config.condition) {
        config.accepts = info?.accepts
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

interface MixedSetterProps extends SetterProps {
  setters?: MixedSetterSetters
}

class MixedSetter extends Component<MixedSetterProps, MixedSetterState> {
  static contextType = EngineContext

  declare context: Engine

  private readonly setters: ReturnType<typeof nomalizeSetters>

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
    const undecided = this.setters.filter(
      ({ condition, accepts }) => !condition && !accepts,
    )
    return (
      this.setters.find(({ condition, accepts, props }) =>
        condition
          ? // it reads the value to show
            condition(
              Object.create(field, { getValue: { value: () => value } }),
            )
          : accepts?.(
              value,
              (typeof props === 'function' ? props(field) : props) ?? {},
            ),
      ) ||
      chosen ||
      undecided.find((setter) => shows(setter, value)) ||
      undecided[0] ||
      this.setters[0]
    )
  }

  /** Opens the dialog of VariableSetter, if that is one of the setters. */
  private get openVariable() {
    return this.setters.some((item) => item.name === 'VariableSetter')
      ? this.context.setters.get('VariableSetter')?.open
      : undefined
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

    const { open } = this.context.setters.get(name) ?? {}
    if (open) {
      open(field)
      return
    }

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
          target.valueTypes?.includes('JSSlot') &&
          !takes(target, value))
      ) {
        const initial = this.initialOf(target, value)
        if (initial !== undefined) onChange(initial)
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
    const { setters, ...restProps } = this.props
    const { field } = restProps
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

    return this.context.setters.render(setterType, {
      ...shallowIntl(setterProps),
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
        if (value === undefined && isLiteral(currentSetter.valueTypes)) {
          this.setState({ used: currentSetter.name })
        }
        restProps.onChange(value)
      },
      getInitialValue: () => this.initialOf(currentSetter),
    })
  }

  private contentsWithVariable(open: NonNullable<Setter['open']>) {
    const { field, mixed, value } = this.props

    const n = this.setters.length

    let setterContent: ReactNode
    let actions: ReactNode
    if (n < 3) {
      const tipContent = field.isUseVariable()
        ? intlNode('Binded: {expr}', { expr: field.getValue()?.value })
        : intlNode('Variable Binding')
      if (n === 1) {
        // =1: show the bound value in place; icon highlighted if bound; a click opens the dialog
        setterContent = this.renderCurrentSetter(this.setters[0])
      } else {
        // =2: show the other setter in place, icon highlighted; click opens the dialog
        // FIXME! use variable placeholder setter

        const otherSetter = this.setters.find(
          (item) => item.name !== 'VariableSetter',
        )!
        setterContent = this.renderCurrentSetter(otherSetter, {
          value:
            !mixed && field.isUseVariable() ? field.getMockOrValue() : value,
        })
      }
      actions = (
        <Title
          className={field.isUseVariable() ? 'variable-binded' : ''}
          title={{
            icon: <FunctionOutlined style={{ fontSize: 16 }} />,
            tip: tipContent,
          }}
          onClick={() => open(field)}
        />
      )
    } else {
      // >=3: show the current setter in place; the icon tip shows the bound value; click shows the setter switcher, clicking another setter switches to it, clicking VariableSetter opens the dialog
      const currentSetter =
        field.isUseVariable() && !this.isHeld
          ? this.setters.find((item) => item.name === 'VariableSetter')
          : this.getCurrentSetter()
      setterContent = this.renderCurrentSetter(currentSetter)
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
    let contents:
      | {
          setterContent: ReactNode
          actions: ReactNode
        }
      | undefined

    const { openVariable } = this
    if (openVariable) {
      contents = this.contentsWithVariable(openVariable)
    } else {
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
        className="lc-setter-mixed"
      >
        {contents.setterContent}
        <div className="lc-setter-actions">{contents.actions}</div>
      </div>
    )
  }
}

export default defineSetter({ name: 'MixedSetter', component: MixedSetter })
