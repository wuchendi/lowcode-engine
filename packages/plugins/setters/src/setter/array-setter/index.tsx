import { DeleteOutlined, EditOutlined, HolderOutlined } from '@ant-design/icons'
import { commonUI, config } from '@cdlab996/lowcode-engine'
import type {
  IPublicModelSettingField,
  IPublicTypeFieldConfig,
  IPublicTypeSetterConfig,
  IPublicTypeSetterType,
  IPublicTypeSettingsPopup,
} from '@cdlab996/lowcode-types'
import {
  isJSExpression,
  isPlainObject,
  isSetterConfig,
} from '@cdlab996/lowcode-utils'
import { Alert, Button } from 'antd'
import * as React from 'react'
import { Component, Fragment } from 'react'
import Sortable from './sortable'
import './style.css'
import { intl } from '../../locale'
import { clone, isList, kindOf } from '../../value'
import JsonFallback from '../json-setter/fallback'

const { Title, PopupContext } = commonUI

interface ArraySetterState {
  items: IPublicModelSettingField[]
}

/**
 * onItemChange handles a data change at a single index of ArraySetter,
 * so target.path is always [propName1, propName2, arrayIndex, key?].
 * The index is the item's current key (kept equal to its position on remove
 * and sort), read at call time.
 *
 * @param target
 * @param value
 */
function onItemChange(
  target: IPublicModelSettingField,
  item: IPublicModelSettingField,
  props: ArraySetterProps,
) {
  const targetPath: Array<string | number> = target?.path
  if (!targetPath || targetPath.length < 2) {
    console.warn(
      `[ArraySetter] onItemChange got an invalid target.path <${
        targetPath || 'undefined'
      }>, expected [propName, arrayIndex, key?]`,
    )
    return
  }
  const { field } = props
  const { path } = field
  if (path[0] !== targetPath[0]) {
    console.warn(
      `[ArraySetter] field.path[0] !== target.path[0] <${path[0]} !== ${targetPath[0]}>`,
    )
    return
  }
  try {
    const fieldValue = [...(field.getValue() || [])]
    fieldValue[Number(item.name)] = item.getValue()
    field?.setValue(fieldValue)
  } catch (e) {
    console.warn('[ArraySetter] extraProps.setValue failed :', e)
  }
}

interface ArraySetterProps {
  value: any[]
  field: IPublicModelSettingField
  itemSetter?: IPublicTypeSetterType
  /**
   * Key of the child records: every record gets a field of that name, edited
   * by the same setter.
   */
  childrenKey?: string
  columns?: IPublicTypeFieldConfig[]
  multiValue?: boolean
  hideDescription?: boolean
  onChange?: (values: any[]) => void
  removeProp?: () => void
  extraProps?: {
    renderFooter?: (
      options: ArraySetterProps & { onAdd: (val?: {}) => void },
    ) => React.ReactNode
  }
}

type RecordConfig = { items?: IPublicTypeFieldConfig[] }

/** The fields of the records, when they are edited by an ObjectSetter. */
function recordConfig(
  itemSetter: IPublicTypeSetterType | undefined,
): RecordConfig | undefined {
  if (
    !isSetterConfig(itemSetter) ||
    itemSetter.componentName !== 'ObjectSetter'
  ) {
    return undefined
  }
  const { config } = (itemSetter.props ?? {}) as { config?: RecordConfig }
  return Array.isArray(config?.items) ? config : undefined
}

/**
 * The item setter with the field of the child records. It refers to the
 * given item setter, so each level is built when its list is shown.
 */
function withChildren({
  itemSetter,
  childrenKey,
}: ArraySetterProps): IPublicTypeSetterType | undefined {
  const recordFields = recordConfig(itemSetter)
  if (
    !childrenKey ||
    !recordFields ||
    recordFields.items!.some((item) => item.name === childrenKey)
  ) {
    return itemSetter
  }
  const setter = itemSetter as IPublicTypeSetterConfig
  const children: IPublicTypeFieldConfig = {
    name: childrenKey,
    title: intl('ChildrenTitle'),
    setter: {
      componentName: 'ArraySetter',
      props: { itemSetter, childrenKey },
    },
  }
  return {
    ...setter,
    props: {
      ...setter.props,
      config: { ...recordFields, items: [...recordFields.items!, children] },
    },
  }
}

/** Setters of plain values: they cannot show an object or an expression. */
const LITERAL_SETTERS = [
  'StringSetter',
  'TextAreaSetter',
  'NumberSetter',
  'BoolSetter',
  'ColorSetter',
]

/** Whether the item setter cannot show an item (ObjectSetter tells itself). */
function needsJson(
  itemSetter: IPublicTypeSetterType | undefined,
  item: unknown,
) {
  const name = isSetterConfig(itemSetter)
    ? itemSetter.componentName
    : itemSetter
  const kind = kindOf(item)
  if (
    !LITERAL_SETTERS.includes(name as string) ||
    kind === undefined ||
    kind === 'string' ||
    kind === 'number' ||
    kind === 'boolean'
  ) {
    return false
  }
  // Bound to a variable, which the engine's own switch shows
  return !(isJSExpression(item) && config.get('supportVariableGlobally'))
}

export class ListSetter extends Component<ArraySetterProps, ArraySetterState> {
  state: ArraySetterState = {
    items: [],
  }

  private scrollToLast = false

  constructor(props: ArraySetterProps) {
    super(props)
  }

  static getDerivedStateFromProps(
    props: ArraySetterProps,
    state: ArraySetterState,
  ) {
    const items: IPublicModelSettingField[] = []
    const { value, field } = props
    const valueLength = value && Array.isArray(value) ? value.length : 0

    for (let i = 0; i < valueLength; i++) {
      let item = state.items[i]
      if (!item) {
        item = field.createField({
          name: i.toString(),
          setter: withChildren(props),
          forceInline: 1,
          type: 'field',
          extraProps: {
            // Adding an item writes its initial value; showing it does not
            ignoreDefaultValue: () => true,
            setValue: (target: IPublicModelSettingField) => {
              onItemChange(target, item, props)
            },
          },
        })
      }
      items.push(item)
    }

    return {
      items,
    }
  }

  onSort(sortedIds: Array<string | number>) {
    const { onChange, value: oldValues } = this.props
    const { items } = this.state
    const values: any[] = []
    const newItems: IPublicModelSettingField[] = []
    sortedIds.forEach((id, index) => {
      const itemIndex = items.findIndex((item) => item.id === id)
      values[index] = oldValues[itemIndex]
      newItems[index] = items[itemIndex]
      newItems[index].setKey(index)
    })
    this.setState({ items: newItems })
    onChange?.(values)
  }

  onAdd(newValue?: { [key: string]: any }) {
    const { itemSetter, field, onChange, value = [] } = this.props
    const initialValue = (itemSetter as any)?.initialValue
    const defaultValue = newValue
      ? newValue
      : typeof initialValue === 'function'
        ? initialValue(field)
        : clone(initialValue)
    this.scrollToLast = true
    onChange?.([...(value || []), defaultValue])
  }

  onRemove(removed: IPublicModelSettingField) {
    const { onChange, value } = this.props
    const { items } = this.state
    const index = items.indexOf(removed)
    const newItems = items.filter((item) => item !== removed)
    const values = (value || []).filter((_, i) => i !== index)
    for (let i = index; i < newItems.length; i++) {
      newItems[i].setKey(i)
    }
    removed.remove()
    this.setState({ items: newItems })
    const pureValues = values.map((item: any) =>
      isPlainObject(item) ? { ...item } : item,
    )
    onChange?.(pureValues)
  }

  componentDidUpdate(_: ArraySetterProps, prevState: ArraySetterState) {
    for (const item of prevState.items) {
      if (!this.state.items.includes(item)) item.purge()
    }
  }

  componentWillUnmount() {
    this.state.items.forEach((field) => {
      field.purge()
    })
  }

  render() {
    const { hideDescription, itemSetter, value, extraProps = {} } = this.props
    const { renderFooter } = extraProps
    let columns: any = null
    const { items } = this.state
    const { scrollToLast } = this
    this.scrollToLast = false
    if (this.props.columns) {
      columns = this.props.columns.map((column) => (
        <Title
          key={column.name}
          title={column.title || (column.name as string)}
        />
      ))
    }

    const lastIndex = items.length - 1

    const content =
      items.length > 0 ? (
        <div className="lc-setter-list-scroll-body">
          <Sortable
            itemClassName="lc-setter-list-card"
            onSort={this.onSort.bind(this)}
          >
            {items.map((field, index) => (
              <ArrayItem
                key={field.id}
                scrollIntoView={scrollToLast && index === lastIndex}
                field={field}
                value={value[index]}
                asJson={needsJson(itemSetter, value[index])}
                onRemove={this.onRemove.bind(this, field)}
              />
            ))}
          </Sortable>
        </div>
      ) : (
        <div className="lc-setter-list-notice">
          {this.props.multiValue ? (
            <Alert type="warning" title={intl('ArrayMultiValue')} />
          ) : (
            <Alert type="info" title={intl('ArrayEmpty')} />
          )}
        </div>
      )

    return (
      <div className="lc-setter-list lc-block-setter">
        {!hideDescription && columns && items.length > 0 ? (
          <div className="lc-setter-list-columns">{columns}</div>
        ) : null}
        {content}
        <div className="lc-setter-list-add">
          {!renderFooter ? (
            <Button
              type="link"
              onClick={() => {
                this.onAdd()
              }}
            >
              <span>{intl('ArrayAdd')}</span>
            </Button>
          ) : (
            renderFooter({ ...this.props, onAdd: this.onAdd.bind(this) })
          )}
        </div>
      </div>
    )
  }
}
class ArrayItem extends Component<{
  field: IPublicModelSettingField
  value: unknown
  /** The item setter cannot show the value. */
  asJson: boolean
  onRemove: () => void
  scrollIntoView: boolean
}> {
  private shell?: HTMLDivElement | null

  componentDidMount() {
    if (this.props.scrollIntoView && this.shell) {
      this.shell.parentElement!.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      })
    }
  }

  render() {
    const { onRemove, field, value, asJson } = this.props
    return (
      <div
        className="lc-listitem"
        ref={(ref) => {
          this.shell = ref
        }}
      >
        <div className="lc-listitem-body">
          {asJson ? (
            <JsonFallback inline field={field} value={value} />
          ) : (
            commonUI.createSettingFieldView(field, field.parent)
          )}
        </div>
        <div className="lc-listitem-actions">
          <Button
            size="small"
            type="text"
            onClick={onRemove}
            className="lc-listitem-action"
            icon={<DeleteOutlined />}
          />
          <Button
            draggable
            size="small"
            type="text"
            className="lc-listitem-handler"
            icon={<HolderOutlined />}
          />
        </div>
      </div>
    )
  }
}

class TableSetter extends ListSetter {
  // todo:
  // forceInline = 1
  // has more actions
}

export default class ArraySetter extends Component<
  Omit<ArraySetterProps, 'columns'> & {
    mode?: 'popup' | 'list'
    forceInline?: boolean
  }
> {
  static contextType = PopupContext

  declare context: IPublicTypeSettingsPopup

  private pipe: ReturnType<IPublicTypeSettingsPopup['create']> | undefined

  componentWillUnmount() {
    this.pipe?.close()
  }

  componentDidUpdate() {
    if (!isList(this.props.value)) this.pipe?.close()
  }

  render() {
    const { mode, forceInline, ...props } = this.props
    const { field, value, onChange, removeProp } = props
    if (!isList(value)) {
      return (
        <JsonFallback
          inline={!!forceInline}
          field={field}
          value={value}
          onChange={onChange as (value: unknown) => void}
          removeProp={removeProp}
        />
      )
    }
    const columns = recordConfig(props.itemSetter)
      ?.items!.filter(
        (item) =>
          item.isRequired ||
          item.important ||
          (isSetterConfig(item.setter) && item.setter.isRequired),
      )
      .slice(0, 4)

    if (mode === 'popup' || forceInline) {
      const title = (
        <Fragment>
          {intl('EditPrefix')}
          <Title title={field.title} />
        </Fragment>
      )
      if (!this.pipe) {
        let width = 360
        if (columns) {
          if (columns.length === 3) {
            width = 480
          } else if (columns.length > 3) {
            width = 600
          }
        }
        this.pipe = this.context.create({ width })
      }
      const { pipe } = this

      pipe.send(
        <TableSetter key={field.id} {...props} columns={columns} />,
        title,
      )
      return (
        <Button
          type={forceInline ? 'default' : 'primary'}
          icon={<EditOutlined />}
          onClick={(e) => {
            pipe.show(e.target as Element, field.id)
          }}
        >
          {forceInline ? title : intl('EditArray')}
        </Button>
      )
    } else {
      return <ListSetter {...props} columns={columns} />
    }
  }
}
