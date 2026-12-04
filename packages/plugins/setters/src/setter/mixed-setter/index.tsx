import { FunctionOutlined, SwapOutlined } from '@ant-design/icons'
import { common, commonUI, setters } from '@cdlab996/lowcode-engine'
import type {
  IPublicModelSettingField,
  IPublicTypeCustomView,
  IPublicTypeDynamicProps,
  IPublicTypeDynamicSetter,
  IPublicTypeSetterConfig,
  IPublicTypeTitleContent,
} from '@cdlab996/lowcode-types'
import { isDynamicSetter, isSetterConfig } from '@cdlab996/lowcode-utils'
import { Dropdown } from 'antd'
import classNames from 'classnames'
import type { ReactNode } from 'react'
import React, { Component } from 'react'
import { intlNode } from './locale'

import './index.css'

const { Title } = commonUI
const { getSetter, getSettersMap, createSetterContent } = setters

/** Translates the i18n values of setter props. */
function shallowIntl(data: object): Record<string, unknown> {
  return Object.fromEntries(
    Object.entries(data).map(([key, value]) => [key, common.utils.intl(value)]),
  )
}
type SetterType = string | IPublicTypeDynamicSetter | IPublicTypeCustomView

export interface SetterItem {
  name: string
  title: IPublicTypeTitleContent
  setter: SetterType
  props?: object | IPublicTypeDynamicProps
  condition?: (field: IPublicModelSettingField) => boolean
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

/** Prop that remembers the setter chosen for a field. */
function mixedSelectPath(field: IPublicModelSettingField) {
  const path = [...(field.path || [])]
  if (!path.length) return undefined
  path.splice(
    path.length - 1,
    1,
    `_unsafe_MixedSetter_${path[path.length - 1]}_select`,
  )
  return path.join('.')
}

function getMixedSelect(field: IPublicModelSettingField): string | undefined {
  const path = mixedSelectPath(field)
  return path ? field.node?.getPropValue(path) : undefined
}

function setMixedSelect(field: IPublicModelSettingField, usedSetter: string) {
  const path = mixedSelectPath(field)
  if (path) field.node?.setPropValue(path, usedSetter)
}

interface VariableSetter {
  isPopup?: boolean
  show(params: object): void
}

/** The registered VariableSetter, when it is a popup. */
function popupVariableSetter(): VariableSetter | undefined {
  const component = getSetter('VariableSetter')?.component as
    | Partial<VariableSetter>
    | undefined
  return component?.isPopup && component.show
    ? (component as VariableSetter)
    : undefined
}

function nomalizeSetters(setters?: MixedSetterSetters): SetterItem[] {
  if (!setters) {
    const normalized: SetterItem[] = []
    getSettersMap().forEach((setter, name) => {
      if (name === 'MixedSetter') {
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
      const info = getSetter(config.setter)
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

export default class MixedSetter extends Component<
  {
    field: IPublicModelSettingField
    setters?: MixedSetterSetters
    onSetterChange?: (field: IPublicModelSettingField, name: string) => void
    onChange?: (val: unknown) => void
    value?: unknown
    className?: string
  },
  { used?: string }
> {
  private fromMixedSetterSelect = false

  private setters = nomalizeSetters(this.props.setters)

  // set name ,used in setting Transducer
  static displayName = 'MixedSetter'

  state = { used: getMixedSelect(this.props.field) }

  private get used() {
    return this.state.used
  }

  private getCurrentSetter() {
    const { field } = this.props
    let firstMatched: SetterItem | undefined
    let firstDefault: SetterItem | undefined
    for (const setter of this.setters) {
      if (setter.name === this.used) {
        return setter
      }
      if (!setter.condition) {
        if (!firstDefault) {
          firstDefault = setter
        }
        continue
      }
      if (!firstMatched && setter.condition(field)) {
        firstMatched = setter
      }
    }
    return firstMatched || firstDefault || this.setters[0]
  }

  // A popup VariableSetter replaces the inline setter switch.
  private hasVariableSetter = this.setters.some(
    (item) => item.name === 'VariableSetter',
  )

  private useSetter = (name: string, usedName: string) => {
    this.fromMixedSetterSelect = true
    const { field } = this.props

    if (name === 'VariableSetter') {
      const setterComponent = popupVariableSetter()
      if (setterComponent) {
        setterComponent.show({ prop: field })
        this.syncSelectSetter(name)
        return
      }
    } else {
      // Setting a variable type to undefined directly would change the initial value
      if (name !== this.used) {
        // reset value
        field.setValue(undefined)
      }
    }
    if (name === this.used) {
      return
    }

    const usedSetter = this.setters.find((item) => item.name === usedName)
    // Get this setter's value type
    const usedValueType = usedSetter?.valueType || ['string']

    const setter = this.setters.find((item) => item.name === name)

    const valueType = setter?.valueType || ['string']

    // Keep the current value when both setters share a value type
    const fieldValue = usedValueType.some((item) => valueType.includes(item))
      ? field.getValue()
      : undefined

    this.syncSelectSetter(name)

    if (setter) {
      this.handleInitial(setter, fieldValue)
    }
  }

  private syncSelectSetter(name: string) {
    // TODO: sync into engine ext.props
    const { field } = this.props
    this.setState({ used: name })
    setMixedSelect(field, name)
  }

  private handleInitial({ initialValue }: SetterItem, fieldValue?: unknown) {
    const { field, onChange } = this.props
    let newValue = initialValue
    if (typeof newValue === 'function') {
      newValue = newValue(field)
    } else if (fieldValue) {
      newValue = fieldValue
    }
    onChange?.(newValue)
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

    return createSetterContent(setterType, {
      fromMixedSetterSelect: this.fromMixedSetterSelect,
      ...shallowIntl(setterProps),
      field,
      ...restProps,
      ...extraProps,
      ...dynamicProps,
      onInitial: () => {
        this.handleInitial(currentSetter)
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
              setterComponent.show({ prop: field })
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
          value: field.getMockOrValue(),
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
            setterComponent.show({ prop: field })
          }}
        />
      )
    } else {
      // >=3: show the current setter <the bound value, click calls VariableSetter.show> in place; the icon tip shows the bound value; click shows the setter switcher, clicking another setter switches to it, clicking Variable Setter -> VariableSetter.show
      const currentSetter =
        !this.used && field.isUseVariable()
          ? this.setters.find((item) => item.name === 'VariableSetter')
          : this.getCurrentSetter()
      if (currentSetter?.name === 'VariableSetter') {
        setterContent = (
          <a
            onClick={() => {
              setterComponent.show({ prop: field })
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
    const usedName = currentSetter?.name || this.used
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
      const setterComponent = popupVariableSetter()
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
