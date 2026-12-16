import type { Engine } from '@cdlab996/lowcode-engine'
import { defineSetter, EngineContext } from '@cdlab996/lowcode-engine'
import type {
  IPublicTypeJSExpression,
  SetterProps,
} from '@cdlab996/lowcode-types'
import { isJSExpression } from '@cdlab996/lowcode-utils'
import { AutoComplete, Input, Tooltip } from 'antd'
import React, { PureComponent } from 'react'
import type { MessageKey } from '../../locale'
import { intl } from '../../locale'
import { currentRoot, rootState } from '../../utils'

import './index.css'

const helpMap: Record<string, MessageKey> = {
  this: 'HelpThis',
  state: 'HelpState',
  props: 'HelpProps',
  context: 'HelpContext',
  schema: 'HelpSchema',
  component: 'HelpComponent',
  constants: 'HelpConstants',
  utils: 'HelpUtils',
  dataSourceMap: 'HelpDataSourceMap',
  field: 'HelpField',
}

interface ExpressionSetterProps
  extends SetterProps<IPublicTypeJSExpression | string> {
  /** Initial completion items. */
  dataSource?: string[]
}

interface ExpressionSetterState {
  value: string
  dataSource: string[]
}

class ExpressionView extends PureComponent<
  ExpressionSetterProps,
  ExpressionSetterState
> {
  static contextType = EngineContext

  declare context: Engine

  static defaultProps = {
    dataSource: [],
    placeholder: '',
    value: '',
  }

  expression = React.createRef<HTMLDivElement>()

  t: ReturnType<typeof setTimeout> | undefined

  $input: HTMLInputElement | undefined

  listenerFun: ((event: KeyboardEvent | MouseEvent) => void) | undefined

  static getInitValue(val: ExpressionSetterProps['value']): string {
    if (isJSExpression(val)) return val.value
    if (typeof val === 'string') {
      const arr = val.match(/^\{\{(.*?)\}\}$/)
      return arr ? arr[1] : val
    }
    return String(val ?? '')
  }

  constructor(props: ExpressionSetterProps) {
    super(props)
    this.state = {
      value: ExpressionView.getInitValue(props.value),
      dataSource: props.dataSource || [],
    }
  }

  onChange(value: string) {
    const realInputValue = value
    this.setState({ value: realInputValue })
    // Prepend the variable expression by default
    this.t && clearTimeout(this.t)
    this.t = setTimeout(this.flush, 300)
  }

  /** Writes the typed text now. */
  flush = () => {
    if (!this.t) return
    clearTimeout(this.t)
    this.t = undefined
    this.props.onChange({ type: 'JSExpression', value: this.state.value })
  }

  /**
   * Get the AutoComplete data source
   * @param  {String}
   * @return {Array}
   */
  getDataSource(): string[] {
    const root = currentRoot(this.context.project as never)
    const stateMap = rootState(root)
    const dataSource: string[] = []

    const datasourceMap = root?.dataSource
    const list = datasourceMap?.list || []

    for (const key in stateMap) {
      dataSource.push(`this.${key}`)
    }

    for (const item of list) {
      if (item && item.id) {
        dataSource.push(`this.${item.id}`)
      }
    }

    return dataSource
  }

  /**
   * Filter by the input
   * @param  {String}
   * @param  {String}
   * @return {Boolen}
   */
  filterOption(inputValue: string | number, item?: { value?: unknown }) {
    const cursorIndex = this.getInputCursorPosition()
    if (typeof inputValue != 'string') return false
    const preStr = inputValue.slice(0, cursorIndex)
    const lastKey = preStr.split('.').pop()
    if (!lastKey) return true
    return String(item?.value).indexOf(lastKey) > -1
  }

  render() {
    const { value, dataSource } = this.state
    const { placeholder } = this.props
    const isValObject = value === '[object Object]'
    const title = isValObject
      ? intl('ExpressionValueIllegal')
      : value || placeholder || intl('ExpressionJs')
    const cursorIndex = this.getInputCursorPosition()
    const childNode = cursorIndex ? (
      <div className="cursor-blink">
        {title.slice(0, cursorIndex)}
        <b>|</b>
        {title.slice(cursorIndex)}
      </div>
    ) : (
      title
    )

    return (
      <div
        ref={this.expression}
        style={{ width: '100%', display: 'inline-block' }}
      >
        <Tooltip
          trigger={isValObject ? 'click' : 'focus'}
          placement="topLeft"
          classNames={{ root: 'code-input-overlay' }}
          title={childNode}
        >
          {isValObject ? (
            <span>{value}</span>
          ) : (
            <div>
              <AutoComplete
                style={{ width: '100%' }}
                options={dataSource.map((key) => ({
                  value: key,
                  label: (
                    <>
                      <div className="code-input-value">{key}</div>
                      <div className="code-input-help">
                        {helpMap[key] && intl(helpMap[key])}
                      </div>
                    </>
                  ),
                }))}
                value={value}
                classNames={{ popup: { root: 'expression-setter-item-inner' } }}
                onChange={this.onChange.bind(this)}
                onBlur={this.flush}
                showSearch={{ filterOption: this.filterOption.bind(this) }}
              >
                <Input
                  placeholder={placeholder || intl('ExpressionJs')}
                  prefix={<span style={{ color: '#999' }}>{'{{'}</span>}
                  suffix={<span style={{ color: '#999' }}>{'}}'}</span>}
                />
              </AutoComplete>
            </div>
          )}
        </Tooltip>
      </div>
    )
  }

  componentDidMount() {
    this.$input = this.findInputElement()
    if (this.$input) {
      this.listenerFun = (event) => {
        const isMoveKey =
          event instanceof KeyboardEvent &&
          ['ArrowLeft', 'ArrowUp', 'ArrowRight', 'Meta'].includes(event.key)
        const isMouseup = event.type == 'mouseup'
        if (isMoveKey || isMouseup) {
          const dataSource = this.getDataSource()
          this.setState({
            dataSource,
          })
        }
      }
      this.$input.addEventListener('keyup', this.listenerFun, false)
      this.$input.addEventListener('mouseup', this.listenerFun, false)
    }
  }

  componentDidUpdate(prevProps: ExpressionSetterProps) {
    // The value changed elsewhere (undo, the dialog)
    const value = ExpressionView.getInitValue(this.props.value)
    if (
      !this.t &&
      value !== this.state.value &&
      value !== ExpressionView.getInitValue(prevProps.value)
    ) {
      this.setState({ value })
    }
  }

  componentWillUnmount() {
    clearTimeout(this.t)
    if (this.listenerFun && this.$input) {
      this.$input.removeEventListener('keyup', this.listenerFun, false)
      this.$input.removeEventListener('mouseup', this.listenerFun, false)
    }
  }

  /**
   * Get the Input DOM node
   */
  findInputElement() {
    return this.expression.current?.getElementsByTagName('input')[0]
  }

  /**
   * Get the cursor position
   *
   */
  getInputCursorPosition() {
    return this.$input?.selectionStart ?? undefined
  }
}

export default defineSetter({
  name: 'ExpressionSetter',
  title: { type: 'i18n', 'zh-CN': '表达式输入', 'en-US': 'Expression' },
  valueTypes: ['JSExpression'],
  accepts: isJSExpression,
  recommend: true,
  defaultProps: { placeholder: intl('ExpressionPlaceholder') },
  component: ExpressionView,
})
