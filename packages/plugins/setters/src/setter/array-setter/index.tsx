import { DeleteOutlined, EditOutlined, HolderOutlined } from '@ant-design/icons'
import { commonUI } from '@cdlab996/lowcode-engine'
import type {
  IPublicModelSettingField,
  IPublicTypeFieldConfig,
  IPublicTypeSetterType,
  IPublicTypeSettingsPopup,
} from '@cdlab996/lowcode-types'
import { isSetterConfig } from '@cdlab996/lowcode-utils'
import { Alert, Button } from 'antd'
import * as React from 'react'
import { Component, Fragment } from 'react'
import Sortable from './sortable'
import './style.css'
import { intl } from '../../locale'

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
  columns?: IPublicTypeFieldConfig[]
  multiValue?: boolean
  hideDescription?: boolean
  onChange?: (values: any[]) => void
  extraProps?: {
    renderFooter?: (
      options: ArraySetterProps & { onAdd: (val?: {}) => void },
    ) => React.ReactNode
  }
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
          setter: props.itemSetter,
          forceInline: 1,
          type: 'field',
          extraProps: {
            defaultValue: value[i],
            setValue: (target: IPublicModelSettingField) => {
              onItemChange(target, item, props)
            },
          },
        })
        item.setValue(value[i])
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
        : initialValue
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
    removed.purge()
    this.setState({ items: newItems })
    const pureValues = values.map((item: any) =>
      typeof item === 'object' ? Object.assign({}, item) : item,
    )
    onChange?.(pureValues)
  }

  componentWillUnmount() {
    this.state.items.forEach((field) => {
      field.purge()
    })
  }

  render() {
    const { hideDescription, extraProps = {} } = this.props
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
    const { onRemove, field } = this.props
    return (
      <div
        className="lc-listitem"
        ref={(ref) => {
          this.shell = ref
        }}
      >
        <div className="lc-listitem-body">
          {commonUI.createSettingFieldView(field, field.parent)}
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

  render() {
    const { mode, forceInline, ...props } = this.props
    const { field, itemSetter } = props
    let columns: IPublicTypeFieldConfig[] | undefined
    if (
      isSetterConfig(itemSetter) &&
      itemSetter.componentName === 'ObjectSetter'
    ) {
      const setterProps = itemSetter.props as
        | { config?: { items?: IPublicTypeFieldConfig[] } }
        | undefined
      const items = setterProps?.config?.items
      if (items && Array.isArray(items)) {
        columns = items.filter(
          (item) =>
            item.isRequired ||
            item.important ||
            (isSetterConfig(item.setter) && item.setter.isRequired),
        )
        if (columns.length > 4) {
          columns = columns.slice(0, 4)
        }
      }
    }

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
      return <ListSetter {...props} columns={columns?.slice(0, 4)} />
    }
  }
}
