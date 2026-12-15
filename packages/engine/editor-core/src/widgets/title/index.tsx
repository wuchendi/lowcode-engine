import type {
  IPublicTypeI18nData,
  IPublicTypeTipConfig,
  IPublicTypeTitleConfig,
  IPublicTypeTitleProps,
} from '@cdlab996/lowcode-types'
import { createIcon, isI18nData, isTitleConfig } from '@cdlab996/lowcode-utils'
import { Tooltip } from 'antd'
import classNames from 'classnames'
import type { ReactNode } from 'react'
import { Component, createRef, isValidElement } from 'react'
import { intl } from '../../intl'
import './title.css'

/**
 * Split the label into text fragments by keywords
 * Example: title = 'Custom page layout', keywords = 'page' returns ['Custom ', 'page', ' layout']
 * @param label title
 * @param keywords keywords
 * @returns list of text fragments
 */
function splitLabelByKeywords(label: string, keywords: string): string[] {
  const len = keywords.length
  const fragments: string[] = []
  let str = label

  while (str.length > 0) {
    const index = str.indexOf(keywords)

    if (index === 0) {
      fragments.push(keywords)
      str = str.slice(len)
    } else if (index < 0) {
      fragments.push(str)
      str = ''
    } else {
      fragments.push(str.slice(0, index))
      str = str.slice(index)
    }
  }

  return fragments
}

export class Title extends Component<
  IPublicTypeTitleProps,
  { truncated: boolean }
> {
  state = { truncated: false }

  private labelRef = createRef<HTMLSpanElement>()

  constructor(props: any) {
    super(props)
    this.handleClick = this.handleClick.bind(this)
  }

  handleClick(e: React.MouseEvent) {
    const { title, onClick } = this.props as any
    const url = title && (title.docUrl || title.url)
    if (url) {
      window.open(url)
      // Avoid triggering the row action (e.g. collapsing the panel)
      e.stopPropagation()
    }
    // TODO: interaction conflict; currently only 2 setters registered by mixedSetter use onClick
    onClick && onClick(e)
  }

  /** The text stays whole in the DOM, CSS cuts it: measured when hovered */
  handleMouseEnter = () => {
    const label = this.labelRef.current
    if (label)
      this.setState({ truncated: label.scrollWidth > label.clientWidth })
  }

  renderLabel = (label: string | IPublicTypeI18nData | ReactNode) => {
    let { match, keywords } = this.props

    if (!label) {
      return null
    }

    const intlLabel = intl(label)

    if (typeof intlLabel !== 'string') {
      return <span className="lc-title-txt">{intlLabel}</span>
    }

    let labelToRender: ReactNode = intlLabel

    if (match && keywords) {
      const fragments = splitLabelByKeywords(intlLabel as string, keywords)

      labelToRender = fragments.map((f) => (
        <span style={{ color: f === keywords ? 'red' : 'inherit' }}>{f}</span>
      ))
    }

    if (this.props.ellipsis) {
      return (
        <span ref={this.labelRef} className="lc-title-txt lc-title-ellipsis">
          {labelToRender}
        </span>
      )
    }
    return <span className="lc-title-txt">{labelToRender}</span>
  }

  render() {
    // eslint-disable-next-line prefer-const
    const { title, className, ellipsis } = this.props
    let _title: IPublicTypeTitleConfig
    if (title == null) {
      return null
    }
    if (isValidElement(title)) {
      return title
    }
    if (typeof title === 'string' || isI18nData(title)) {
      _title = { label: title }
    } else if (isTitleConfig(title)) {
      _title = title
    } else {
      _title = {
        label: title,
      }
    }

    const icon = _title.icon ? createIcon(_title.icon, { size: 20 }) : null

    const tip: IPublicTypeTipConfig | null = _title.tip
      ? typeof _title.tip === 'object' &&
        !(isValidElement(_title.tip) || isI18nData(_title.tip))
        ? (_title.tip as IPublicTypeTipConfig)
        : { children: _title.tip }
      : null

    const content = (
      <span
        className={classNames('lc-title', className, _title.className, {
          'has-tip': !!tip,
          'only-icon': !_title.label,
        })}
        onClick={this.handleClick}
        onMouseEnter={ellipsis ? this.handleMouseEnter : undefined}
      >
        {icon ? <b className="lc-title-icon">{icon}</b> : null}
        {this.renderLabel(_title.label)}
      </span>
    )
    // a cut label shows in full, above the tip
    const fullLabel =
      ellipsis && this.state.truncated ? intl(_title.label) : null
    let tipContent = tip?.children ? intl(tip.children as ReactNode) : null
    if (fullLabel && tipContent === fullLabel) tipContent = null
    if (!ellipsis && !tipContent) return content
    return (
      <Tooltip
        title={
          fullLabel && tipContent ? (
            <>
              <div>{fullLabel}</div>
              <div>{tipContent}</div>
            </>
          ) : (
            fullLabel || tipContent
          )
        }
        placement={tip?.direction ?? 'top'}
        classNames={{ root: tip?.className }}
      >
        {content}
      </Tooltip>
    )
  }
}
