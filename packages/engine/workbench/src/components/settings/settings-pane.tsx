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
  SetterProps,
} from '@cdlab996/lowcode-types'
import {
  cloneDeep,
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

  /** The setter of the field, what the meta gives it and its default. */
  get setterInfo() {
    const { extraProps, componentMeta, setter } = this.field
    const { defaultValue, supportVariable } = extraProps
    const shellField = this.field.internalToShellField()

    let type: string | IPublicTypeCustomView | undefined
    let props: Record<string, unknown> = {}
    let initialValue: unknown

    if (Array.isArray(setter)) {
      type = 'MixedSetter'
      props = { setters: setter }
    } else if (isSetterConfig(setter)) {
      type = setter.componentName
      // a copy: the props belong to the meta
      props = {
        ...(typeof setter.props === 'function'
          ? setter.props(shellField)
          : setter.props),
      }
      initialValue = setter.initialValue
    } else if (setter) {
      type = setter
    }

    if (defaultValue != null && !('defaultValue' in props)) {
      props.defaultValue = defaultValue
      initialValue ??= defaultValue
    }

    // Adjust depending on whether variable binding is supported
    // supportVariableGlobally only applies to standard components; vc must be configured separately
    const supportVariableGlobally =
      this.field.designer!.config.get('supportVariableGlobally', false) &&
      isStandardComponent(componentMeta)
    if (shouldUseVariableSetter(supportVariable, supportVariableGlobally)) {
      if (type !== 'MixedSetter') {
        type = 'MixedSetter'
        props = { setters: [setter, 'VariableSetter'] }
      } else if (
        Array.isArray(props.setters) &&
        !props.setters.includes('VariableSetter')
      ) {
        // VariableSetter is not used on its own
        props.setters = [...props.setters, 'VariableSetter']
      }
    }
    return { type, props, initialValue }
  }

  /** What every setter gets, whatever the meta gives it. */
  private setterProps(
    isMixed: boolean,
    initialValue: unknown,
  ): SetterProps<any> & { key: string } {
    const { field } = this
    const { forceInline, onChange } = field.extraProps
    const shellField = field.internalToShellField()
    const value = isMixed ? undefined : field.getValue()
    return {
      key: field.id,
      field: shellField,
      value: value === undefined && !isMixed ? field.getDefaultValue() : value,
      ...(isMixed && { mixed: true }),
      ...(forceInline && { compact: forceInline > 2 ? 'cell' : 'row' }),
      onChange(value) {
        field.setValue(value, true)
        onChange?.(value, shellField)
      },
      getInitialValue: () =>
        typeof initialValue === 'function'
          ? initialValue(shellField)
          : cloneDeep(initialValue),
    }
  }

  render() {
    const { field, stageName } = this
    const { extraProps } = field

    if (!this.visible) {
      return null
    }

    const { type, props, initialValue } = this.setterInfo
    const { isMixed } = field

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
        type &&
        this.setters?.render(type, {
          ...(isMixed && { placeholder: intl('Multiple Value') }),
          ...shallowIntl(props),
          ...this.setterProps(
            isMixed,
            initialValue ??
              (typeof type === 'string'
                ? this.setters?.get(type)?.initialValue
                : undefined),
          ),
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
