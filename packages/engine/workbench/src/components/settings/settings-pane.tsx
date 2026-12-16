import type {
  IComponentMeta,
  ISettingEntry,
  ISettingField,
  ISettingTopEntry,
} from '@cdlab996/lowcode-designer'
import { SettersToken, shallowIntl } from '@cdlab996/lowcode-engine-core'
import { observer } from '@cdlab996/lowcode-shared/react'
import type {
  IPublicApiSetters,
  IPublicTypeCustomView,
} from '@cdlab996/lowcode-types'
import {
  createContent,
  isSetterConfig,
  isSettingField,
  shouldUseVariableSetter,
} from '@cdlab996/lowcode-utils'
import type { ReactNode } from 'react'
import { Component, Fragment } from 'react'
import { intl } from '../../locale'
import { Stage } from '../../stage'
import { WorkbenchToken } from '../../workbench'
import { createField } from '../field'
import PopupService, { PopupPipe } from '../popup'

function isStandardComponent(componentMeta: IComponentMeta | null | undefined) {
  if (!componentMeta) return false
  const { prototype } = componentMeta
  return prototype == null
}

type SettingFieldViewProps = { field: ISettingField }

class SettingFieldView extends Component<SettingFieldViewProps> {
  stageName: string | undefined

  setters?: IPublicApiSetters

  constructor(props: SettingFieldViewProps) {
    super(props)

    const { field } = this.props
    const { extraProps } = field
    const { display } = extraProps

    const { services } = field.designer!
    const { stages } = services.get(WorkbenchToken)
    this.setters = services.get(SettersToken)
    let stageName: string | undefined
    if (display === 'entry') {
      stageName = `${field.getNode().id}_${field.name?.toString()}`
      // In place of one of the same name, which has the old field
      stages.set(
        stageName,
        new Stage(
          <Fragment>
            {field.items.map((item, index) =>
              createSettingFieldView(item, field, index),
            )}
          </Fragment>,
          field.title,
        ),
      )
    }
    this.stageName = stageName
  }

  get field() {
    return this.props.field
  }

  get visible() {
    const { extraProps } = this.field
    const { condition } = extraProps
    try {
      return typeof condition === 'function'
        ? condition(this.field.internalToShellField()) !== false
        : true
    } catch (error) {
      console.error('exception when condition (hidden) is excuted', error)
    }

    return true
  }

  get setterInfo(): {
    setterProps: any
    initialValue: any
    setterType: any
  } {
    const { extraProps, componentMeta } = this.field
    const { defaultValue } = extraProps

    const { setter } = this.field
    // the setter's props: a config, a function of the field, or MixedSetter's
    let setterProps: Record<string, any> = {}
    let setterType: any
    let initialValue: any = null

    if (Array.isArray(setter)) {
      setterType = 'MixedSetter'
      setterProps = {
        setters: setter,
      }
    } else if (isSetterConfig(setter)) {
      setterType = setter.componentName
      if (setter.props) {
        // a copy: the props belong to the meta
        setterProps = {
          ...(typeof setter.props === 'function'
            ? setter.props(this.field.internalToShellField())
            : setter.props),
        }
      }
      if (setter.initialValue != null) {
        initialValue = setter.initialValue
      }
    } else if (setter) {
      setterType = setter
    }

    if (defaultValue != null && !('defaultValue' in setterProps)) {
      setterProps.defaultValue = defaultValue
      if (initialValue == null) {
        initialValue = defaultValue
      }
    }

    if (this.field.valueState === -1) {
      setterProps.multiValue = true
      if (!('placeholder' in setterProps)) {
        setterProps.placeholder = intl('Multiple Value')
      }
    }

    // Adjust depending on whether variable binding is supported
    const supportVariable = this.field.extraProps?.supportVariable
    // supportVariableGlobally only applies to standard components; vc must be configured separately
    const supportVariableGlobally =
      this.field.designer!.config.get('supportVariableGlobally', false) &&
      isStandardComponent(componentMeta)
    const isUseVariableSetter = shouldUseVariableSetter(
      supportVariable,
      supportVariableGlobally,
    )
    if (isUseVariableSetter === false) {
      return {
        setterProps,
        initialValue,
        setterType,
      }
    }

    if (setterType === 'MixedSetter') {
      // VariableSetter is not used on its own
      if (
        Array.isArray(setterProps.setters) &&
        !setterProps.setters.includes('VariableSetter')
      ) {
        setterProps.setters = [...setterProps.setters, 'VariableSetter']
      }
    } else {
      setterType = 'MixedSetter'
      setterProps = {
        setters: [setter, 'VariableSetter'],
      }
    }
    return {
      setterProps,
      initialValue,
      setterType,
    }
  }

  /** What the setter shows: the default while there is no value. */
  get value() {
    if (this.field.valueState === -1) return null
    const value = this.field.getValue()
    return value === undefined ? this.field.getDefaultValue() : value
  }

  render() {
    const field = this.field
    const { extraProps } = field
    const visible = this.visible

    if (!visible) {
      return null
    }

    const {
      setterProps = {},
      setterType,
      initialValue = null,
    } = this.setterInfo

    const value = this.value

    let onChangeAPI = extraProps?.onChange
    let stageName = this.stageName

    return createField(
      {
        meta:
          field?.componentMeta?.npm ||
          field?.componentMeta?.componentName ||
          '',
        title: field.title,
        collapsed: !field.expanded,
        valueState: field.isRequired ? 10 : field.valueState,
        onExpandChange: (expandState) => field.setExpanded(expandState),
        onClear: () => field.clearValue(),
        // field: field,
        // stages,
        stageName,
        ...extraProps,
      },
      !stageName &&
        this.setters?.createSetterContent(setterType, {
          ...shallowIntl(setterProps),
          forceInline: extraProps.forceInline,
          key: field.id,
          // === injection
          selected: field.top?.getNode()?.internalToShellNode(),
          field: field.internalToShellField(),
          // === IO
          value, // reaction point
          initialValue,
          onChange: (value: any) => {
            field.setValue(value, true)
            if (onChangeAPI) onChangeAPI(value, field.internalToShellField())
          },
          onInitial: () => {
            if (initialValue == null) {
              return
            }
            const value =
              typeof initialValue === 'function'
                ? initialValue(field.internalToShellField())
                : initialValue
            field.setValue(value, true)
          },

          removeProp: () => {
            if (field.name) {
              field.parent.clearPropValue(field.name)
            }
          },
        }),
      extraProps.forceInline ? 'plain' : extraProps.display,
    )
  }
}
observer(SettingFieldView)

type SettingGroupViewProps = SettingFieldViewProps
class SettingGroupView extends Component<SettingGroupViewProps> {
  stageName: string | undefined

  constructor(props: SettingGroupViewProps) {
    super(props)
    const { field } = this.props
    const { extraProps } = field
    const { display } = extraProps
    const { stages } = field.designer!.services.get(WorkbenchToken)
    // const items = field.items;

    let stageName: string | undefined
    if (display === 'entry') {
      stageName = `${field.getNode().id}_${field.name?.toString()}`
      // In place of one of the same name, which has the old field
      stages.set(
        stageName,
        new Stage(
          <Fragment>
            {field.items.map((item, index) =>
              createSettingFieldView(item, field, index),
            )}
          </Fragment>,
          field.title,
        ),
      )
    }
    this.stageName = stageName
  }

  render() {
    const { field } = this.props
    const { extraProps } = field
    const { condition, display } = extraProps
    const visible =
      field.isSingle && typeof condition === 'function'
        ? condition(field.internalToShellField()) !== false
        : true

    if (!visible) {
      return null
    }

    // todo: split collapsed state | field.items for optimize
    return createField(
      {
        meta:
          field.componentMeta?.npm || field.componentMeta?.componentName || '',
        title: field.title,
        collapsed: !field.expanded,
        onExpandChange: (expandState) => field.setExpanded(expandState),
        // field: field,
        // stages,
        stageName: this.stageName,
      },
      field.items.map((item, index) =>
        createSettingFieldView(item, field, index),
      ),
      display,
    )
  }
}
observer(SettingGroupView)

export function createSettingFieldView(
  field: ISettingField | IPublicTypeCustomView,
  fieldEntry: ISettingEntry,
  index?: number,
) {
  if (isSettingField(field)) {
    if (field.isGroup) {
      return <SettingGroupView field={field as ISettingField} key={field.id} />
    } else {
      return <SettingFieldView field={field as ISettingField} key={field.id} />
    }
  } else {
    return createContent(field as ReactNode, { key: index, field: fieldEntry })
  }
}

export type SettingsPaneProps = {
  target: ISettingTopEntry | ISettingField
}

export class SettingsPane extends Component<SettingsPaneProps> {
  private popupPipe = new PopupPipe()

  render() {
    const { target } = this.props
    const { items } = target

    return (
      <div className="lc-settings-pane">
        {/* todo: add head for single use */}
        <PopupService popupPipe={this.popupPipe}>
          <div className="lc-settings-content">
            {items.map((item, index) =>
              createSettingFieldView(item, target, index),
            )}
          </div>
        </PopupService>
      </div>
    )
  }
}
observer(SettingsPane)
