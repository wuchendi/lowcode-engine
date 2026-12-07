import { EditOutlined } from '@ant-design/icons'
import { commonUI } from '@cdlab996/lowcode-engine'
import type {
  IPublicModelSettingField,
  IPublicTypeCustomView,
  IPublicTypeFieldConfig,
  IPublicTypeFieldExtraProps,
  IPublicTypeSetterType,
  IPublicTypeSettingsPopup,
  IPublicTypeTitleContent,
} from '@cdlab996/lowcode-types'
import { isI18nData, isSetterConfig } from '@cdlab996/lowcode-utils'
import { Button } from 'antd'
import * as React from 'react'
import { Component } from 'react'
import './index.css'
import { intl } from '../../locale'
import { isRecord, shownValue } from '../../value'
import JsonFallback from '../json-setter/fallback'

const { Title, PopupContext } = commonUI

/** Title of the object: a prop name of the object, or a function. */
type ObjectDescriptor =
  | string
  | ((field: IPublicModelSettingField) => IPublicTypeTitleContent)

export default class ObjectSetter extends Component<{
  field: IPublicModelSettingField
  value?: unknown
  descriptor?: ObjectDescriptor
  config: ObjectSetterConfig
  mode?: 'popup' | 'form'
  // 1: in tablerow  2: in listrow 3: in column-cell
  forceInline?: number
  onChange?: (value: unknown) => void
  removeProp?: () => void
}> {
  render() {
    const { mode, forceInline = 0, onChange, removeProp, ...props } = this.props
    const { field, value } = props
    if (!isRecord(value)) {
      return (
        <JsonFallback
          inline={!!forceInline}
          field={field}
          value={value}
          onChange={onChange}
          removeProp={removeProp}
        />
      )
    }
    if (forceInline || mode === 'popup') {
      if (forceInline > 2 || mode === 'popup') {
        // popup
        return <RowSetter {...props} primaryButton={!forceInline} />
      } else {
        return <RowSetter columns={forceInline > 1 ? 2 : 4} {...props} />
      }
    } else {
      // form
      return <FormSetter {...props} />
    }
  }
}

interface ObjectSetterConfig {
  items?: IPublicTypeFieldConfig[]
  extraSetter?: IPublicTypeSetterType
  /** Whether a click outside closes the popup (the default). */
  canCloseByOutSideClick?: boolean
}

interface RowSetterProps {
  value?: unknown
  field: IPublicModelSettingField
  descriptor?: ObjectDescriptor
  config: ObjectSetterConfig
  columns?: number
  primaryButton?: boolean
}

interface RowSetterState {
  items: IPublicModelSettingField[]
}

type SetValue = IPublicTypeFieldExtraProps['setValue']

/** The `setValue` of a child field, which also calls the parent's. */
function chained(own: SetValue, parent: SetValue): SetValue {
  if (!parent) return own
  return (target, value) => {
    own?.(target, value)
    parent(target, value)
  }
}

/** A field of the record. */
function createChild(
  field: IPublicModelSettingField,
  conf: IPublicTypeFieldConfig,
  extra?: IPublicTypeFieldExtraProps,
) {
  return field.createField({
    ...conf,
    ...extra,
    extraProps: {
      ...conf.extraProps,
      setValue: chained(
        conf.extraProps?.setValue ?? conf.setValue,
        field.extraProps.setValue,
      ),
    },
  })
}

/** The quick edit fields of a row; the ones it has are kept. */
function getItemsFromProps(props: RowSetterProps, state: RowSetterState) {
  const { config, field, columns } = props
  const items: IPublicModelSettingField[] = []
  if (columns && config?.items) {
    const l = Math.min(config.items.length, columns)
    for (const conf of config.items) {
      if (
        conf.isRequired ||
        conf.important ||
        (isSetterConfig(conf.setter) && conf.setter.isRequired)
      ) {
        items.push(
          state.items.find((item) => item.name === conf.name) ??
            // in column-cell
            createChild(field, conf, { forceInline: 3 }),
        )
      }
      if (items.length >= l) {
        break
      }
    }
  }
  return items
}

/** Keys whose text identifies a record. */
const TITLE_KEYS = ['title', 'label', 'name', 'key']

/** What identifies the record of a field. */
function recordTitle(
  field: IPublicModelSettingField,
  descriptor?: ObjectDescriptor,
): IPublicTypeTitleContent {
  const record = shownValue(field)
  const texts: unknown[] =
    typeof descriptor === 'function'
      ? [descriptor(field)]
      : descriptor
        ? [
            field.getPropValue(descriptor),
            isRecord(record) && record?.[descriptor],
          ]
        : []
  if (isRecord(record)) {
    texts.push(...TITLE_KEYS.map((key) => record?.[key]))
  }
  for (const value of texts) {
    if (value == null || value === '') continue
    if (typeof value === 'number') return String(value)
    if (typeof value === 'string' || typeof descriptor === 'function') {
      return value as IPublicTypeTitleContent
    }
    if (isI18nData(value)) return value
  }
  const index = Number(field.name)
  return field.name === '' || Number.isNaN(index)
    ? field.title
    : intl('ObjectItem', { index: index + 1 })
}

class RowSetter extends Component<RowSetterProps, RowSetterState> {
  static contextType = PopupContext

  declare context: IPublicTypeSettingsPopup

  state: RowSetterState = {
    items: [],
  }

  static getDerivedStateFromProps(
    props: RowSetterProps,
    state: RowSetterState,
  ) {
    return {
      items: getItemsFromProps(props, state),
    }
  }

  private dispose: (() => void) | undefined

  componentDidMount() {
    const { descriptor, field } = this.props
    let mounted = false
    this.dispose = field.onEffect(() => {
      // what the title reads is what the effect follows
      recordTitle(field, descriptor)
      if (mounted) this.forceUpdate()
    })
    mounted = true
  }

  componentWillUnmount() {
    this.dispose?.()
    this.pipe?.close()
  }

  shouldComponentUpdate(nextProps: RowSetterProps) {
    return this.props.value !== nextProps.value
  }

  private pipe: ReturnType<IPublicTypeSettingsPopup['create']> | undefined

  render() {
    const { items } = this.state
    const { field, config, descriptor } = this.props

    const pipe = (this.pipe ??= this.context.create({
      width: 320,
      canCloseByOutSideClick: config?.canCloseByOutSideClick,
    }))

    const title = <Title title={recordTitle(field, descriptor)} />

    pipe.send(
      <FormSetter key={field.id} field={field} config={config} />,
      title,
    )

    if (items && items.length) {
      return (
        <div className="lc-setter-object-row">
          <Button
            className="lc-setter-object-row-edit"
            size="small"
            type="text"
            icon={<EditOutlined />}
            onClick={(e) => {
              pipe.show(e.target as Element, field.id)
            }}
          />
          <div className="lc-setter-object-row-body">
            {items.map((item) => commonUI.createSettingFieldView(item, field))}
          </div>
        </div>
      )
    }

    return (
      <div className="lc-setter-object-row">
        <Button
          className="lc-setter-object-row-edit"
          size="small"
          type="text"
          icon={<EditOutlined />}
          onClick={(e) => {
            pipe.show(e.target as Element, field.id)
          }}
        />
        <div className="lc-setter-object-row-body">{title}</div>
      </div>
    )
  }
}

interface FormSetterProps {
  field: IPublicModelSettingField
  config: ObjectSetterConfig
}
class FormSetter extends Component<FormSetterProps> {
  private items: (IPublicModelSettingField | IPublicTypeCustomView)[]

  constructor(props: FormSetterProps) {
    super(props)
    const { config, field } = props
    const own = field.items
    this.items =
      Array.isArray(own) && own.length > 0
        ? own
        : (config?.items || []).map((conf) => createChild(field, conf))
    // TODO: extraConfig for custom fields
  }

  render() {
    const { field } = this.props
    return (
      <div className="lc-setter-object lc-block-setter">
        {this.items.map((item, index) =>
          commonUI.createSettingFieldView(item, field, index),
        )}
      </div>
    )
  }
}
