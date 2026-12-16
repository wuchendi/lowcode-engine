import {
  CloseOutlined,
  PushpinFilled,
  PushpinOutlined,
} from '@ant-design/icons'
import { HelpTip, intl, Title } from '@cdlab996/lowcode-engine-core'
import { observer } from '@cdlab996/lowcode-shared/react'
import { createContent, createIcon } from '@cdlab996/lowcode-utils'
import { Button, Tooltip } from 'antd'
import classNames from 'classnames'
import type { ReactNode } from 'react'
import type { Panel, Widget } from '../items'
import './item-views.css'

/** An icon with the title in a tooltip, or the title where there is none. */
function Dock({
  icon,
  title,
  actived,
  onClick,
}: {
  icon?: Widget['config']['icon']
  title?: ReactNode
  actived?: boolean
  onClick?: () => void
}) {
  const button = (
    <Button
      variant="text"
      color={actived ? 'primary' : 'default'}
      className={classNames('lc-dock', { actived })}
      icon={icon ? createIcon(icon, { size: 20 }) : undefined}
      onClick={onClick}
    >
      {icon ? null : title}
    </Button>
  )
  return icon && title ? (
    <Tooltip title={title} placement="right">
      {button}
    </Tooltip>
  ) : (
    button
  )
}

const withDisabled = (disabled: boolean, body: ReactNode) =>
  disabled ? <div className="lc-widget-disabled">{body}</div> : body

export const WidgetView = observer(function WidgetView({
  widget,
}: {
  widget: Widget
}) {
  if (!widget.visible) return null
  const { content, contentProps, icon, title, onClick } = widget.config
  return withDisabled(
    widget.disabled,
    content == null ? (
      <Dock icon={icon} title={intl(title as ReactNode)} onClick={onClick} />
    ) : (
      createContent(content, contentProps)
    ),
  )
})

/** The button of a panel at the left. */
export const PanelDock = observer(function PanelDock({
  panel,
}: {
  panel: Panel
}) {
  return withDisabled(
    panel.disabled,
    <Dock
      icon={panel.config.icon}
      title={intl(panel.config.title as ReactNode)}
      actived={panel.visible}
      onClick={() => panel.toggle()}
    />,
  )
})

export const PanelView = observer(function PanelView({
  panel,
}: {
  panel: Panel
}) {
  if (!panel.mounted) return null
  const { area, config, pinned } = panel
  const { title, help, hideTitleBar, content, contentProps } = config
  const titled = title && !hideTitleBar
  const body = createContent(content, contentProps)
  return (
    <div
      className={classNames(titled ? 'lc-titled-panel' : 'lc-panel', {
        hidden: !panel.visible,
      })}
      data-name={panel.name}
      data-keep-visible-while-dragging={config.keepVisibleWhileDragging}
    >
      {area !== 'right' && !hideTitleBar && (
        <>
          {area === 'left' && (
            <Button
              type="text"
              size="small"
              className="lc-pane-icon-fix"
              onClick={() => panel.togglePinned()}
              icon={pinned ? <PushpinFilled /> : <PushpinOutlined />}
            />
          )}
          <Button
            type="text"
            size="small"
            className="lc-pane-icon-close"
            onClick={() => panel.hide()}
            icon={<CloseOutlined />}
          />
        </>
      )}
      {titled ? (
        <>
          <div
            className={classNames('lc-panel-title', {
              actived: panel.visible,
            })}
          >
            <Title title={title} />
            {help ? <HelpTip help={help} /> : null}
          </div>
          <div className="lc-panel-body">{body}</div>
        </>
      ) : (
        body
      )}
    </div>
  )
})
