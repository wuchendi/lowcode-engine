import { Title } from '@cdlab996/lowcode-editor-core'
import type {
  IPublicModelEditor,
  IPublicTypeTitleContent,
} from '@cdlab996/lowcode-types'
import classNames from 'classnames'
import { isObject } from 'lodash'
import type { ErrorInfo, MouseEvent, ReactNode } from 'react'
import { Component } from 'react'
import type { PopupPipe } from '../popup'
import { PopupContext } from '../popup'
import './index.css'
import { LeftOutlined, RightOutlined } from '@ant-design/icons'
import { Logger } from '@cdlab996/lowcode-utils'
import { Collapse } from 'antd'
import { intl } from '../../locale'
import InlineTip from './inlinetip'

const logger = new Logger({ level: 'warn', bizName: 'skeleton:field' })

export interface FieldProps {
  children?: ReactNode
  className?: string
  meta?: { package: string; componentName: string } | string
  title?: IPublicTypeTitleContent | null
  editor?: IPublicModelEditor
  defaultDisplay?:
    | 'accordion'
    | 'inline'
    | 'block'
    | 'plain'
    | 'popup'
    | 'entry'
  collapsed?: boolean
  valueState?: number
  name?: string
  tip?: any
  onExpandChange?: (expandState: boolean) => void
  onClear?: () => void
}

export class Field extends Component<FieldProps> {
  state = {
    collapsed: this.props.collapsed,
    display: this.props.defaultDisplay || 'inline',
    hasError: false,
  }

  private body: HTMLDivElement | null = null

  private dispose?: () => void

  constructor(props: any) {
    super(props)
    this.handleClear = this.handleClear.bind(this)
    this.clickHandler = this.clickHandler.bind(this)
  }

  private toggleExpand = () => {
    const { onExpandChange } = this.props
    // eslint-disable-next-line react/no-access-state-in-setstate
    const collapsed = !this.state.collapsed
    this.setState({
      collapsed,
    })
    onExpandChange && onExpandChange(!collapsed)
  }

  private deployBlockTesting() {
    if (this.dispose) {
      this.dispose()
    }
    const { body } = this
    if (!body) {
      return
    }
    const check = () => {
      const setter = body.firstElementChild
      if (setter && setter.classList.contains('lc-block-setter')) {
        this.setState({
          display: 'block',
        })
      } else {
        this.setState({
          display: 'inline',
        })
      }
    }
    const observer = new MutationObserver(check)
    check()
    observer.observe(body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['class'],
    })
    this.dispose = () => observer.disconnect()
  }

  private handleClear(e: React.MouseEvent) {
    e.stopPropagation()
    this.props.onClear && this.props.onClear()
  }

  componentDidMount() {
    const { defaultDisplay } = this.props
    if (!defaultDisplay || defaultDisplay === 'inline') {
      this.deployBlockTesting()
    }
  }

  componentWillUnmount() {
    if (this.dispose) {
      this.dispose()
    }
  }

  static getDerivedStateFromError() {
    return {
      hasError: true,
    }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    logger.error(`${this.props.title} has error`, error, errorInfo)
  }

  getTipContent(propName: string, tip?: any): any {
    let tipContent = (
      <div>
        <div>
          {intl('Attribute: ')}
          {propName}
        </div>
      </div>
    )

    if (isObject(tip)) {
      tipContent = (
        <div>
          <div>
            {intl('Attribute: ')}
            {propName}
          </div>
          <div>
            {intl('Description: ')}
            {(tip as any).content}
          </div>
        </div>
      )
    } else if (tip) {
      tipContent = (
        <div>
          <div>
            {intl('Attribute: ')}
            {propName}
          </div>
          <div>
            {intl('Description: ')}
            {tip}
          </div>
        </div>
      )
    }
    return tipContent
  }

  clickHandler(event?: MouseEvent) {
    const { editor, name, title, meta } = this.props
    editor?.eventBus.emit('setting.setter.field.click', {
      name,
      title,
      meta,
      event,
    })
  }

  render() {
    const { hasError } = this.state
    if (hasError) {
      return null
    }

    const {
      className,
      children,
      meta,
      title,
      valueState,
      name: propName,
      tip,
    } = this.props
    const { display, collapsed } = this.state
    const isAccordion = display === 'accordion'
    let hostName = ''
    if (typeof meta === 'object') {
      hostName = `${meta?.package || ''}-${meta.componentName || ''}`
    } else if (typeof meta === 'string') {
      hostName = meta
    }
    const id = `${hostName}-${propName || (title as any)['en-US'] || (title as any)['zh-CN']}`
    const tipContent = this.getTipContent(propName!, tip)
    const head = (
      <div className="lc-field-title">
        {createValueState(valueState, this.handleClear)}
        <Title
          title={title || ''}
          onClick={this.clickHandler}
          ellipsis={display === 'inline'}
        />
        <InlineTip position="top">{tipContent}</InlineTip>
      </div>
    )
    const body = (
      <div
        key="body"
        ref={(shell) => {
          this.body = shell
        }}
        className="lc-field-body"
      >
        {children}
      </div>
    )
    // Groups (block and accordion fields) are antd Collapse panels
    if (display === 'block' || isAccordion) {
      return (
        <div
          className={classNames(`lc-field lc-${display}-field`, className)}
          id={id}
        >
          <Collapse
            className="lc-group-collapse"
            size="small"
            ghost
            activeKey={isAccordion && collapsed ? [] : ['body']}
            onChange={isAccordion ? this.toggleExpand : undefined}
            items={[
              {
                key: 'body',
                label: head,
                showArrow: isAccordion,
                collapsible: isAccordion ? undefined : 'icon',
                children: body,
              },
            ]}
          />
        </div>
      )
    }
    return (
      <div
        className={classNames(`lc-field lc-${display}-field`, className)}
        id={id}
      >
        {display !== 'plain' && <div className="lc-field-head">{head}</div>}
        {body}
      </div>
    )
  }
}

/**
 * **Interaction patent point**
 *
 * -1 multiple values
 * 0 | null no value
 * 1 similar values, e.g. arrays of the same length
 * 2 single value
 * 10 required
 *
 * TODO: turn number to enum
 */
function createValueState(
  _valueState?: number,
  _onClear?: (e: React.MouseEvent) => void,
) {
  return null
}

export interface PopupFieldProps extends FieldProps {
  width?: number
}

export class PopupField extends Component<PopupFieldProps> {
  static contextType = PopupContext

  private pipe: any

  static defaultProps: PopupFieldProps = {
    width: 300,
  }

  render() {
    const { className, children, title, width } = this.props
    if (!this.pipe) {
      this.pipe = (this.context as PopupPipe).create({ width })
    }

    const titleElement = title && (
      <div className="lc-field-title">
        <Title title={title} />
      </div>
    )

    this.pipe.send(
      <div className="lc-field-body">{children}</div>,
      titleElement,
    )

    return (
      <div className={classNames('lc-field lc-popup-field', className)}>
        {title && (
          <div
            className="lc-field-head"
            onClick={(e) => {
              this.pipe.show((e as any).target)
            }}
          >
            <div className="lc-field-title">
              <Title title={title} />
            </div>
            <LeftOutlined className="lc-field-icon" />
          </div>
        )}
      </div>
    )
  }
}

export interface EntryFieldProps extends FieldProps {
  stageName?: string
}

export class EntryField extends Component<EntryFieldProps> {
  render() {
    const { title, className, stageName } = this.props
    const classNameList = classNames('lc-field', 'lc-entry-field', className)

    return (
      <div className={classNameList}>
        <div className="lc-field-head" data-stage-target={stageName}>
          <div className="lc-field-title">
            <Title title={title || ''} />
          </div>
          <RightOutlined className="lc-field-icon" />
        </div>
      </div>
    )
  }
}

export class PlainField extends Component<FieldProps> {
  render() {
    const { className, children } = this.props
    return (
      <div className={classNames('lc-field lc-plain-field', className)}>
        <div className="lc-field-body">{children}</div>
      </div>
    )
  }
}
