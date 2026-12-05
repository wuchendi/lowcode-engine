import {
  DeleteOutlined,
  LinkOutlined,
  SettingOutlined,
} from '@ant-design/icons'
import { common, event, project, skeleton } from '@cdlab996/lowcode-engine'
import type { IPublicTypeI18nData } from '@cdlab996/lowcode-types'
import { Menu, Radio, Table } from 'antd'
import React, { Component } from 'react'
import nativeEvents from './native-events'

import './index.css'
import { intl } from '../../locale'
import { currentRoot } from '../../utils'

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
  disabled?: boolean
}

interface NativeEventGroup {
  category?: string
  name: string
  eventList: EventItem[]
  disabled?: boolean
}

/** A bound event. */
interface EventData {
  type: string | null
  name: string
  relatedEventName?: string
  paramStr?: string
}

interface EventsValue {
  eventDataList: EventData[]
  eventList: EventItem[]
}

/** `supports.events` entries of the component meta. */
type EventDefinition =
  | { type: 'nativeEvents'; list: NativeEventGroup[] }
  | { type: 'events' | 'lifeCycleEvent'; list: EventItem[] }

interface EventsSetterProps {
  value?: EventsValue | EventData[]
  definition: EventDefinition[]
  onChange: (value: EventsValue) => void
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

function eventDataListOf(value: EventsSetterProps['value']): EventData[] {
  if (!value) return []
  return Array.isArray(value) ? value : value.eventDataList || []
}

export default class EventsSetter extends Component<
  EventsSetterProps,
  EventsSetterState
> {
  state: EventsSetterState = {
    eventBtns: [],
    eventList: [],
    selectType: null,
    nativeEventList: [],
    lifeCycleEventList: [],
    isRoot: false,
    eventDataList: eventDataListOf(this.props.value),
  }

  componentDidMount() {
    this.initEventBtns()

    this.initEventList()
    event.on(`common:${SETTER_NAME}.bindEvent`, this.bindEvent)
  }

  componentWillUnmount() {
    event.off(`common:${SETTER_NAME}.bindEvent`, this.bindEvent)
  }

  initLifeCycleEventDataList = () => {
    const { isRoot } = this.state
    if (isRoot && !this.props.value) {
      const lifeCycles = currentRoot(project as never)?.lifeCycles
      const eventDataList: EventData[] = []
      if (lifeCycles) {
        for (const key in lifeCycles) {
          eventDataList.push({
            name: key,
            relatedEventName: key,
            type: EVENT_CONTENTS.LIFE_CYCLE_EVENT,
          })
        }

        this.setState({
          eventDataList,
        })
      }
    }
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
      this.initLifeCycleEventDataList,
    )
  }

  initEventList() {
    const { definition } = this.props
    let nativeEventList: NativeEventGroup[] = []
    definition.map((item) => {
      if (item.type === DEFINITION_EVENT_TYPE.EVENTS) {
        this.checkEventListStatus(item)
        this.setState({
          eventList: item.list,
        })
      }

      if (item.type === DEFINITION_EVENT_TYPE.NATIVE_EVENTS) {
        this.checkEventListStatus(item)
        nativeEventList = item.list
      }

      if (item.type === DEFINITION_EVENT_TYPE.LIFE_CYCLE_EVENT) {
        this.checkEventListStatus(item)
        this.setState({
          lifeCycleEventList: item.list,
        })
      }

      return item
    })

    if (nativeEventList.length == 0) {
      nativeEventList = nativeEvents
      this.setState({
        nativeEventList,
      })
    }
  }

  checkEventListStatus = (definition: EventDefinition) => {
    const { eventDataList } = this.state
    if (definition.type !== DEFINITION_EVENT_TYPE.NATIVE_EVENTS) {
      definition.list.map((item) => {
        item.disabled = false
        eventDataList.map((eventDataItem) => {
          if (item.name === eventDataItem.name) {
            item.disabled = true
          }

          return eventDataItem
        })

        return item
      })
    } else {
      eventDataList.map((eventDataItem) => {
        definition.list.map((item) => {
          item.eventList.map((eventItem) => {
            if (eventItem.name === eventDataItem.name) {
              item.disabled = true
            } else {
              item.disabled = false
            }
            return eventItem
          })
          return item
        })

        return eventDataItem
      })
    }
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
          <span
            className="related-event-name"
            onClick={() =>
              this.onRelatedEventNameClick(record.relatedEventName)
            }
          >
            {record.relatedEventName || ''}
          </span>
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
            this.openDialog(record.relatedEventName, record.name, true)
          }
        />
        <DeleteOutlined
          className="event-operate-icon"
          onClick={() => this.openDeleteEventDialog(record.name)}
        />
      </div>
    )
  }

  updateEventListStatus = (eventName: string, unDisabled = false) => {
    const { eventList, nativeEventList, lifeCycleEventList } = this.state
    eventList.map((item) => {
      if (item.name === eventName) {
        item.disabled = !unDisabled
      }
      return item
    })

    lifeCycleEventList.map((item) => {
      if (item.name === eventName) {
        item.disabled = !unDisabled
      }
      return item
    })

    nativeEventList.map((item) => {
      item.eventList.map((itemData) => {
        if (itemData.name === eventName) {
          itemData.disabled = !unDisabled
        }
        return itemData
      })

      return item
    })
  }

  onRadioChange = (value: string) => {
    this.setState({
      selectType: String(value),
    })
  }

  onEventMenuClick = (eventName: string) => {
    const { selectType, eventDataList } = this.state
    eventDataList.push({
      type: selectType,
      name: eventName,
    })

    this.setState({
      eventDataList,
    })

    this.updateEventListStatus(eventName)
    this.closeEventMenu()
    this.openDialog(eventName, eventName)
  }

  onRelatedEventNameClick = (eventName: string) => {
    // Props event, no navigation needed
    if (/(this\.)?props\./.test(eventName)) {
      return
    }
    skeleton.showPanel('codeEditor')
    setTimeout(() => {
      event.emit('codeEditor.focusByFunction', {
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

  openDeleteEventDialog = (eventName: string) => {
    this.deleteEvent(eventName)
  }

  deleteEvent = (eventName: string) => {
    const { eventDataList, eventList } = this.state
    eventDataList.map((item, index) => {
      if (item.name === eventName) {
        eventDataList.splice(index, 1)
      }

      return item
    })

    this.setState({
      eventDataList,
    })
    this.props.onChange({ eventDataList, eventList })
    this.updateEventListStatus(eventName, true)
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
    event.emit(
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
    paramStr: string,
    bindEventName: string,
  ) => {
    const { eventDataList, eventList } = this.state
    eventDataList.map((item) => {
      if (item.name === bindEventName) {
        item.relatedEventName = relatedEventName
        item.paramStr = paramStr
      }

      return item
    })

    this.setState({
      eventDataList,
    })

    this.props.onChange({ eventDataList, eventList })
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
              disabled: item.disabled,
              label: (
                <div className="event-menu-item">
                  <span>{item.name}</span>
                  {item.description && (
                    <span className="event-menu-helper">
                      {common.utils.intl(item.description)}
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
                disabled: groupItem.disabled,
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
