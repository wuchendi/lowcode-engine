import {
  DeleteOutlined,
  LinkOutlined,
  SettingOutlined,
} from '@ant-design/icons'
import type { Engine } from '@cdlab996/lowcode-engine'
import { EngineContext, intl as textOf } from '@cdlab996/lowcode-engine'
import type {
  IPublicModelNode,
  IPublicModelSettingField,
  IPublicTypeDisposable,
  IPublicTypeI18nData,
} from '@cdlab996/lowcode-types'
import { isJSFunction } from '@cdlab996/lowcode-utils'
import { Menu, Radio, Table } from 'antd'
import React, { Component } from 'react'
import nativeEvents from './native-events'
import { eventFunction, parseEventFunction } from './parse-event-function'

import './index.css'
import { intl } from '../../locale'

const RadioGroup = Radio.Group
const EVENT_CONTENTS = {
  COMPONENT_EVENT: 'componentEvent',
  NATIVE_EVENT: 'nativeEvent',
  LIFE_CYCLE_EVENT: 'lifeCycleEvent',
}

const DEFINITION_EVENT_TYPE = {
  EVENTS: 'events',
  NATIVE_EVENTS: 'nativeEvents',
  LIFE_CYCLE_EVENT: 'lifeCycleEvent',
} as const

const SETTER_NAME = 'event-setter'

interface EventItem {
  name: string
  description?: string | IPublicTypeI18nData
}

interface NativeEventGroup {
  category?: string
  name: string
  eventList: EventItem[]
}

/** A bound event: an event prop holding a JSFunction, or a root lifecycle. */
interface EventData {
  type: string
  name: string
  relatedEventName?: string
  paramStr?: string
  /** The function code, kept when no called method can be read from it. */
  code?: string
}

/** `supports.events` entries of the component meta. */
type EventDefinition =
  | { type: 'nativeEvents'; list: NativeEventGroup[] }
  | { type: 'events' | 'lifeCycleEvent'; list: EventItem[] }

interface EventsSetterProps {
  definition: EventDefinition[]
  /**
   * The selected node, the bound events are read from its props (on the root
   * also from its `lifeCycles` extra prop).
   */
  selected?: IPublicModelNode | null
  /** The setter's field, the event props are written through its `top`. */
  field?: IPublicModelSettingField
}

interface EventsSetterState {
  eventBtns: { value: string; label: string }[]
  eventList: EventItem[]
  selectType: string | null
  nativeEventList: NativeEventGroup[]
  lifeCycleEventList: EventItem[]
  isRoot: boolean
  eventDataList: EventData[]
}

export default class EventsSetter extends Component<
  EventsSetterProps,
  EventsSetterState
> {
  static contextType = EngineContext

  declare context: Engine

  state: EventsSetterState = {
    eventBtns: [],
    eventList: [],
    selectType: null,
    nativeEventList: [],
    lifeCycleEventList: [],
    isRoot: false,
    eventDataList: [],
  }

  private disposePropChange?: IPublicTypeDisposable

  componentDidMount() {
    this.initEventBtns()

    this.initEventList()
    this.context.event.on(`common:${SETTER_NAME}.bindEvent`, this.bindEvent)
    this.watchSelected()
  }

  componentDidUpdate(prevProps: EventsSetterProps) {
    if (prevProps.selected?.id !== this.props.selected?.id) {
      this.watchSelected()
      this.refreshEventDataList()
    }
  }

  componentWillUnmount() {
    this.context.event.off(`common:${SETTER_NAME}.bindEvent`, this.bindEvent)
    this.disposePropChange?.()
  }

  /** Re-read the bound events whenever a prop of the selected node changes. */
  watchSelected() {
    this.disposePropChange?.()
    const { selected } = this.props
    this.disposePropChange = selected?.document?.onChangeNodeProp((info) => {
      if (info.node?.id === selected.id) this.refreshEventDataList()
    })
  }

  /** Component and native event names this setter knows. */
  knownEvents(): { name: string; type: string }[] {
    const { eventList, nativeEventList } = this.state
    return [
      ...eventList.map(({ name }) => ({
        name,
        type: EVENT_CONTENTS.COMPONENT_EVENT,
      })),
      ...nativeEventList.flatMap((group) =>
        group.eventList.map(({ name }) => ({
          name,
          type: EVENT_CONTENTS.NATIVE_EVENT,
        })),
      ),
    ]
  }

  /** The root's lifecycles (`lifeCycles` of the root schema). */
  lifeCycles(): Record<string, unknown> {
    return this.props.selected?.getExtraPropValue('lifeCycles') ?? {}
  }

  isLifeCycle(name: string) {
    return this.state.lifeCycleEventList.some((item) => item.name === name)
  }

  /**
   * The bound events: the root's lifecycles, then every known event whose
   * prop on the selected node holds a JSFunction.
   */
  refreshEventDataList = () => {
    const { isRoot } = this.state
    const { selected } = this.props
    const eventDataList: EventData[] = []
    if (isRoot) {
      const lifeCycles = this.lifeCycles()
      for (const key in lifeCycles) {
        const value = lifeCycles[key]
        const code = isJSFunction(value) ? String(value.value ?? '') : ''
        const parsed = parseEventFunction(code)
        eventDataList.push({
          name: key,
          relatedEventName: key,
          ...parsed,
          type: EVENT_CONTENTS.LIFE_CYCLE_EVENT,
        })
      }
    }
    const seen = new Set<string>()
    for (const { name, type } of this.knownEvents()) {
      if (seen.has(name)) continue
      seen.add(name)
      const value = selected?.getPropValue(name)
      if (!isJSFunction(value)) continue
      const code = String(value.value ?? '')
      const parsed = parseEventFunction(code)
      eventDataList.push({
        type,
        name,
        ...parsed,
        code: parsed.relatedEventName ? undefined : code,
      })
    }
    this.setState({ eventDataList })
  }

  /**
   * Initialize the event buttons
   */
  initEventBtns() {
    const { definition } = this.props
    let isRoot = false
    let isCustom = false
    let eventBtns: EventsSetterState['eventBtns'] = []
    definition.map((item) => {
      if (item.type === DEFINITION_EVENT_TYPE.LIFE_CYCLE_EVENT) {
        isRoot = true
      }

      if (item.type === DEFINITION_EVENT_TYPE.EVENTS) {
        isCustom = true
      }

      return item
    })

    if (isRoot) {
      eventBtns = [
        {
          value: EVENT_CONTENTS.LIFE_CYCLE_EVENT,
          label: intl('LifeCycles'),
        },
      ]
    } else if (isCustom) {
      eventBtns = [
        {
          value: EVENT_CONTENTS.COMPONENT_EVENT,
          label: intl('ComponentEvents'),
        },
      ]
    } else {
      eventBtns = [
        {
          value: EVENT_CONTENTS.NATIVE_EVENT,
          label: intl('NativeEvents'),
        },
      ]
    }

    this.setState(
      {
        eventBtns,
        isRoot,
      },
      this.refreshEventDataList,
    )
  }

  initEventList() {
    const { definition } = this.props
    let nativeEventList: NativeEventGroup[] = []
    definition.map((item) => {
      if (item.type === DEFINITION_EVENT_TYPE.EVENTS) {
        this.setState({
          eventList: item.list,
        })
      }

      if (item.type === DEFINITION_EVENT_TYPE.NATIVE_EVENTS) {
        nativeEventList = item.list
      }

      if (item.type === DEFINITION_EVENT_TYPE.LIFE_CYCLE_EVENT) {
        this.setState({
          lifeCycleEventList: item.list,
        })
      }

      return item
    })

    if (nativeEventList.length == 0) {
      nativeEventList = nativeEvents
    }
    this.setState({
      nativeEventList,
    })
  }

  /**
   * Render the event info
   */
  renderEventInfoCell = (value, index, record) => {
    let eventTagText = ''
    if (record.type === EVENT_CONTENTS.NATIVE_EVENT) {
      eventTagText = intl('TagNative')
    } else if (record.type === EVENT_CONTENTS.COMPONENT_EVENT) {
      eventTagText = intl('TagComponent')
    } else if (record.type === EVENT_CONTENTS.LIFE_CYCLE_EVENT) {
      eventTagText = intl('TagLifeCycle')
    }
    return (
      <div>
        <div className="event-cell">
          <div className="event-type-tag">{eventTagText}</div>
          {record.name}
        </div>
        <div className="event-cell" style={{ marginTop: '8px' }}>
          <LinkOutlined className="related-icon" />
          {record.relatedEventName ? (
            <span
              className="related-event-name"
              onClick={() =>
                this.onRelatedEventNameClick(record.relatedEventName)
              }
            >
              {record.relatedEventName}
            </span>
          ) : (
            <span title={record.code}>{intl('CustomCode')}</span>
          )}
        </div>
      </div>
    )
  }

  /**
   * Render the event actions
   */
  renderEventOperateCell = (rowIndex, colIndex, record) => {
    return (
      <div>
        <SettingOutlined
          className="event-operate-icon"
          style={{ marginLeft: '3px', marginRight: '4px' }}
          onClick={() =>
            this.openDialog(record.relatedEventName || '', record.name, true)
          }
        />
        <DeleteOutlined
          className="event-operate-icon"
          onClick={() => this.openDeleteEventDialog(record)}
        />
      </div>
    )
  }

  onRadioChange = (value: string) => {
    this.setState({
      selectType: String(value),
    })
  }

  onEventMenuClick = (eventName: string) => {
    this.closeEventMenu()
    this.openDialog(eventName, eventName)
  }

  onRelatedEventNameClick = (eventName: string) => {
    // Props event, no navigation needed
    if (/(this\.)?props\./.test(eventName)) {
      return
    }
    this.context.skeleton.showPanel('codeEditor')
    setTimeout(() => {
      this.context.event.emit('codeEditor.focusByFunction', {
        functionName: eventName,
      })
    })
  }

  closeEventMenu = () => {
    if (this.state.selectType !== null) {
      this.setState({
        selectType: null,
      })
    }
  }

  openDeleteEventDialog = (record: EventData) => {
    this.deleteEvent(record)
  }

  deleteEvent = ({ name, type }: EventData) => {
    if (type === EVENT_CONTENTS.LIFE_CYCLE_EVENT) {
      const { [name]: _removed, ...lifeCycles } = this.lifeCycles()
      this.props.selected?.setExtraPropValue('lifeCycles', lifeCycles as never)
    } else {
      this.props.field?.top.clearPropValue(name)
    }
    this.refreshEventDataList()
  }

  openDialog = (
    relatedEventName: string,
    eventName: string,
    isEdit = false,
  ) => {
    const { eventDataList, eventList } = this.state
    let paramStr: string | undefined
    let configEventData: EventItem | undefined // Configured event info
    eventDataList.map((item) => {
      if (item.name == eventName) {
        paramStr = item.paramStr
      }
      return item
    })

    eventList.map((item) => {
      if (item.name == eventName) {
        configEventData = item
      }
      return item
    })
    this.context.event.emit(
      'eventBindDialog.openDialog',

      relatedEventName,
      SETTER_NAME,
      paramStr,
      isEdit,
      eventName,
      configEventData,
    )
  }

  bindEvent = (
    relatedEventName: string,
    paramStr: string | undefined,
    bindEventName: string,
  ) => {
    // Without a method there is nothing to call: keep the current function
    if (!relatedEventName) return
    const value = {
      type: 'JSFunction' as const,
      // Pass the arguments through
      value: eventFunction(relatedEventName, paramStr),
    }
    if (this.state.isRoot && this.isLifeCycle(bindEventName)) {
      this.props.selected?.setExtraPropValue('lifeCycles', {
        ...this.lifeCycles(),
        [bindEventName]: value,
      } as never)
    } else {
      this.props.field?.top.setPropValue(bindEventName, value)
    }
    this.refreshEventDataList()
  }

  render() {
    const {
      eventBtns,
      eventList,
      nativeEventList,
      lifeCycleEventList,
      selectType,
      eventDataList,
    } = this.state
    const showEventList =
      lifeCycleEventList.length > 0 ? lifeCycleEventList : eventList
    const bound = new Set(eventDataList.map((item) => item.name))

    return (
      <div className="lc-block-setter event-body" onClick={this.closeEventMenu}>
        <div className="event-title">
          {eventBtns.length > 1 ? (
            <span>{intl('SelectEventType')}</span>
          ) : (
            <span>{intl('BindEvent')}</span>
          )}
        </div>

        <RadioGroup
          options={eventBtns}
          optionType="button"
          value={selectType ?? undefined}
          onChange={(e) => this.onRadioChange(e.target.value)}
          style={{ width: '100%' }}
        />
        {selectType && selectType != EVENT_CONTENTS.NATIVE_EVENT && (
          <Menu
            className="event-menu"
            selectable={false}
            onClick={({ key }) => this.onEventMenuClick(key)}
            style={{
              width: document.body.clientWidth < 1860 ? '256px' : '357px',
            }}
            items={showEventList.map((item) => ({
              key: item.name,
              disabled: bound.has(item.name),
              label: (
                <div className="event-menu-item">
                  <span>{item.name}</span>
                  {item.description && (
                    <span className="event-menu-helper">
                      {textOf(item.description)}
                    </span>
                  )}
                </div>
              ),
            }))}
          />
        )}

        {selectType && selectType === EVENT_CONTENTS.NATIVE_EVENT && (
          <Menu
            className="event-menu"
            selectable={false}
            onClick={({ key }) => this.onEventMenuClick(key)}
            items={nativeEventList.map((item, index) => ({
              type: 'group' as const,
              key: `group-${index}`,
              label: item.name,
              children: item.eventList.map((groupItem) => ({
                key: groupItem.name,
                disabled: bound.has(groupItem.name),
                label: groupItem.name,
              })),
            }))}
          />
        )}

        <div className="event-table">
          <Table
            locale={{ emptyText: intl('NoData') }}
            dataSource={eventDataList}
            rowKey="name"
            size="small"
            pagination={false}
            columns={[
              {
                title: intl('ExistingEvents'),
                render: (value, record, index) =>
                  this.renderEventInfoCell(value, index, record),
              },
              {
                title: intl('Actions'),
                width: 70,
                render: (_value, record, index) =>
                  this.renderEventOperateCell(index, 1, record),
              },
            ]}
          />
        </div>
      </div>
    )
  }
}
