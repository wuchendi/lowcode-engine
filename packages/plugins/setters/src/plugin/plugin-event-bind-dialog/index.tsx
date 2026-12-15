import { QuestionCircleOutlined, SearchOutlined } from '@ant-design/icons'
import type { Engine } from '@cdlab996/lowcode-engine'
import { EngineContext } from '@cdlab996/lowcode-engine'
import MonacoEditor from '@cdlab996/lowcode-plugin-base-monaco-editor'
import {
  Card,
  Flex,
  Input,
  Menu,
  Modal,
  message,
  Switch,
  Tooltip,
  Typography,
} from 'antd'
import * as React from 'react'
import { Component } from 'react'
import { intl } from '../../locale'
import { currentRoot, rootMethods } from '../../utils'

/** Menu key of the new event item. */
const NEW_EVENT = '__new'

const defaultParams = '{\n \t "testKey":123 \n}'
// Template variable placeholder
const tempPlaceHolder = '${extParams}'
const tempPlaceHolderReg = /\$\{extParams\}/g

const propEventsReg = /(this\.)?props\.[a-zA-Z0-9\-_]+/

const defaultEditorOption = {
  height: '319px',
  width: '100%',
  readOnly: false,
  automaticLayout: true,
  folding: true, // Enable code folding by default
  lineNumbers: 'on',
  wordWrap: 'off',
  formatOnPaste: true,
  fontSize: 12,
  tabSize: 2,
  scrollBeyondLastLine: false,
  fixedOverflowWidgets: false,
  snippetSuggestions: 'top',
  minimap: {
    enabled: false,
  },
  scrollbar: {
    vertical: 'auto',
    horizontal: 'auto',
  },
}

const SystemEventNameMap: any = {
  componentDidMount: true,
  constructor: true,
  componentWillMount: true,
  shouldComponentUpdate: true,
  componentDidUpdate: true,
  render: true,
  componentWillUnmount: true,
}

const HelpTip = ({ children }: { children?: React.ReactNode }) => (
  <Tooltip title={children} placement="top">
    <QuestionCircleOutlined />
  </Tooltip>
)

export default class EventBindDialog extends Component<{
  config: { pluginKey: string }
}> {
  static contextType = EngineContext

  declare context: Engine

  private off?: () => void

  private eventList: any[] = []

  private relatedEventName = ''
  private bindEventName = ''

  state: any = {
    visiable: false,
    setterName: 'event-setter',
    selectedEventName: '',
    eventName: '',
    paramStr: '',
    configEventData: null,
    useParams: false,
  }

  openDialog = (
    bindEventName: string,
    relatedEventName: string,
    isEdit: boolean,
  ) => {
    this.relatedEventName = relatedEventName
    this.bindEventName = bindEventName
    this.initEventName(isEdit)
  }

  closeDialog = () => {
    this.setState({
      visiable: false,
    })
  }

  componentDidMount() {
    const { config } = this.props
    this.off = this.context.event.on(
      `common:${config.pluginKey}.openDialog`,
      (
        relatedEventName: string,
        setterName: string,
        paramStr: string,
        isEdit: boolean,
        bindEventName: string,
        configEventData: object,
      ) => {
        this.setState({
          setterName,
          paramStr: this.formatParmaStr(paramStr),
          configEventData,
          useParams: !!paramStr,
        })

        const methods = rootMethods(currentRoot(this.context.project as never))
        if (methods.length > 0) {
          this.eventList = methods.map((name) => ({ name }))
        }

        this.openDialog(bindEventName, relatedEventName, isEdit)
      },
    )
  }

  componentWillUnmount() {
    this.off?.()
  }

  initEventName = (isEdit?: boolean) => {
    let eventName = this.relatedEventName

    if (!isEdit) {
      this.eventList.forEach((item) => {
        if (item.name === eventName) {
          eventName = `${eventName}_new`
        }
      })
    }

    this.setState({
      eventName,
      selectedEventName: isEdit ? eventName : '',
      visiable: true,
    })
  }

  onInputChange = (eventName: string | number) => {
    this.setState({
      eventName: String(eventName),
    })
  }

  onSelectItem = (eventName: string) => {
    this.setState({
      selectedEventName: eventName,
    })

    // Empty means a new event
    if (eventName === '') {
      this.initEventName()
    } else {
      this.setState({
        selectedEventName: eventName,
        eventName,
      })
    }
  }

  onSearchEvent = () => {}

  onChange = (checked: boolean) => {
    this.setState({
      useParams: checked,
    })
  }

  /**
   * Wrap paramStr into a JS object so monaco does not report format errors
   */
  formatParmaStr = (paramStr: string) => {
    if (!paramStr) {
      return defaultParams
    } else {
      return paramStr
    }
  }

  pickupFunctionName = (codeStr: string) => {
    return codeStr.substring(0, codeStr.indexOf('('))
  }

  removeSpace = (str: string) => {
    return str.replace(/\s*/g, '')
  }

  formatTemplate = (
    template: string,
    eventName: string,
    useParams: boolean,
  ) => {
    let formatTemp: string | undefined
    if (template) {
      const functionName = this.pickupFunctionName(template)

      formatTemp = template.replace(new RegExp(`^s*${functionName}`), eventName)
      if (useParams) {
        formatTemp = formatTemp.replace(tempPlaceHolderReg, 'extParams')
      } else {
        const leftIndex = formatTemp.indexOf('(')
        const rightIndex = formatTemp.indexOf(')')
        // Extract the parameter list inside the parentheses
        const paramList = formatTemp
          .substring(leftIndex + 1, rightIndex)
          .split(',')

        paramList.map((item, index) => {
          if (this.removeSpace(item) === tempPlaceHolder) {
            paramList.splice(index, 1)
          }
          return item
        })

        // Join them back

        formatTemp = `${formatTemp.substring(0, leftIndex)}(${paramList.join(
          ',',
        )})${formatTemp.substring(rightIndex + 1)}`
      }
    }

    return formatTemp
  }

  formatEventName = (eventName: string) => {
    // Support binding this.props.xxxx
    if (propEventsReg.test(eventName)) {
      return eventName.replace(/(this\.)|(\s+)/, '')
    }
    const newEventNameArr = eventName.split('')
    const index = eventName.indexOf('.')
    if (index >= 0) {
      newEventNameArr[index + 1] = newEventNameArr[index + 1].toUpperCase()
    }
    return newEventNameArr.join('').replace(/\./, '')
  }

  onOk = () => {
    const {
      setterName,
      eventName,
      paramStr,
      configEventData = {},
      useParams,
    } = this.state

    const formatEventName = this.formatEventName(eventName)

    if (SystemEventNameMap[formatEventName]) {
      message.error(intl('BuiltinFunctionError'))
      return
    }

    this.context.event.emit(
      `${setterName}.bindEvent`,
      formatEventName,
      useParams ? paramStr : undefined,
      this.bindEventName,
    )

    // A new event is selected && the sourceEditor panel is registered
    if (
      this.state.selectedEventName == '' &&
      !propEventsReg.test(formatEventName)
    ) {
      // Check whether the panel is active
      this.context.skeleton.showPanel('codeEditor')
      const formatTemp = this.formatTemplate(
        configEventData.template,
        formatEventName,
        useParams,
      )
      setTimeout(() => {
        this.context.event.emit('codeEditor.addFunction', {
          functionName: formatEventName,
          template: formatTemp,
        })
      }, 200)
    }

    this.closeDialog()
  }

  onChangeEditor = (paramStr: string) => {
    this.setState({
      paramStr,
    })
  }

  render() {
    const { selectedEventName, eventName, visiable, paramStr, useParams } =
      this.state
    return (
      <Modal
        open={visiable}
        centered
        width={848}
        title={intl('EventBinding')}
        okText={intl('Ok')}
        cancelText={intl('Cancel')}
        onCancel={this.closeDialog}
        onOk={() => this.onOk()}
      >
        <Flex className="event-dialog-body" gap={16}>
          <Flex vertical gap={8} style={{ width: 280 }}>
            <Typography.Text strong>{intl('EventSelect')}</Typography.Text>
            <Card
              size="small"
              styles={{ body: { display: 'flex', height: 392, padding: 0 } }}
            >
              <Menu
                mode="inline"
                style={{ width: 110 }}
                selectedKeys={['component']}
                items={[
                  {
                    key: 'builtin',
                    label: intl('BuiltinFunctions'),
                    disabled: true,
                  },
                  { key: 'component', label: intl('ComponentEventsTab') },
                ]}
              />
              <Flex vertical style={{ flex: 1, minWidth: 0 }}>
                <Input
                  className="event-search-box"
                  prefix={<SearchOutlined />}
                  style={{ margin: 8, width: 'auto' }}
                />
                <Menu
                  className="event-list"
                  mode="inline"
                  style={{ flex: 1, overflowY: 'auto', borderInlineEnd: 0 }}
                  selectedKeys={[selectedEventName || NEW_EVENT]}
                  onClick={({ key }) =>
                    this.onSelectItem(key === NEW_EVENT ? '' : key)
                  }
                  items={[
                    { key: NEW_EVENT, label: intl('NewEvent') },
                    ...this.eventList.map((item) => ({
                      key: item.name,
                      label: item.name,
                    })),
                  ]}
                />
              </Flex>
            </Card>
          </Flex>

          <Flex vertical gap={8} style={{ flex: 1, minWidth: 0 }}>
            <Typography.Text strong>{intl('EventName')}</Typography.Text>
            <Input
              className="event-name-input"
              value={eventName}
              onChange={(e) => this.onInputChange(e.target.value)}
            />
            <Flex align="center" gap={8} style={{ marginTop: 12 }}>
              <Typography.Text strong>{intl('ExtParams')}</Typography.Text>
              <HelpTip>
                {intl('ExtParamsTip')} {intl('ExtParamsExample')}
              </HelpTip>
              <Switch
                checked={useParams}
                size="small"
                checkedChildren={intl('Enable')}
                unCheckedChildren={intl('Disable')}
                onChange={this.onChange}
              />
            </Flex>
            <Card size="small" styles={{ body: { padding: 0 } }}>
              <MonacoEditor
                // its options apply on mount: read-only until params are enabled
                key={String(useParams)}
                value={paramStr}
                {...defaultEditorOption}
                language="json"
                options={{ ...defaultEditorOption, readOnly: !useParams }}
                onChange={(newCode: string) => this.onChangeEditor(newCode)}
              />
            </Card>
          </Flex>
        </Flex>
      </Modal>
    )
  }
}
