import { HelpTip, intl, Title } from '@cdlab996/lowcode-editor-core'
import { observer } from '@cdlab996/lowcode-shared/react'
import type {
  IPublicTypeTipConfig,
  IPublicTypeTitleConfig,
} from '@cdlab996/lowcode-types'
import { createIcon, isTitleConfig } from '@cdlab996/lowcode-utils'
import { Button, Tooltip } from 'antd'
import classNames from 'classnames'
import type { ReactElement, ReactNode } from 'react'
import { Component } from 'react'
import { SkeletonEvents } from '../../skeleton'
import type { DockProps } from '../../types'
import type { Panel } from '../../widget/panel'
import type { PanelDock } from '../../widget/panel-dock'
import { composeTitle } from '../../widget/utils'
import type { IWidget } from '../../widget/widget'
import type { WidgetContainer } from '../../widget/widget-container'
import PanelOperationRow from './panel-operation-row'

import './index.css'

/** A dock: an antd text button with its icon (or label), its tip in a tooltip. */
export function DockView({
  title,
  icon,
  description,
  size,
  className,
  onClick,
  actived,
}: DockProps & { actived?: boolean }) {
  const composed = composeTitle(title, icon, description)
  const config: IPublicTypeTitleConfig = isTitleConfig(composed)
    ? composed
    : { label: composed as IPublicTypeTitleConfig['label'] }
  const tip =
    config.tip && typeof config.tip === 'object' && 'children' in config.tip
      ? (config.tip as IPublicTypeTipConfig).children
      : config.tip
  const button = (
    <Button
      variant="text"
      color={actived ? 'primary' : 'default'}
      className={classNames('lc-dock', className, {
        [`lc-dock-${size}`]: size,
        actived,
      })}
      icon={config.icon ? createIcon(config.icon, { size: 20 }) : undefined}
      onClick={onClick}
    >
      {config.label ? intl(config.label as ReactNode) : null}
    </Button>
  )
  return tip ? (
    <Tooltip title={intl(tip as ReactNode)} placement="right">
      {button}
    </Tooltip>
  ) : (
    button
  )
}

export class PanelDockView extends Component<DockProps & { dock: PanelDock }> {
  private lastActived = false

  componentDidMount() {
    this.checkActived()
  }

  componentDidUpdate() {
    this.checkActived()
  }

  checkActived() {
    const { dock } = this.props
    if (dock.actived !== this.lastActived) {
      this.lastActived = dock.actived
      if (this.lastActived) {
        dock.skeleton.postEvent(
          SkeletonEvents.PANEL_DOCK_ACTIVE,
          dock.name,
          dock,
        )
      } else {
        dock.skeleton.postEvent(
          SkeletonEvents.PANEL_DOCK_UNACTIVE,
          dock.name,
          dock,
        )
      }
    }
  }

  render() {
    const { dock, className, onClick, ...props } = this.props
    return DockView({
      ...props,
      className,
      actived: dock.actived,
      onClick: () => {
        onClick && onClick()
        dock.togglePanel()
      },
    })
  }
}
observer(PanelDockView)

export class DialogDockView extends Component {}

export class TitledPanelView extends Component<{
  panel: Panel
  area?: string
}> {
  private lastVisible = false

  componentDidMount() {
    this.checkVisible()
  }

  componentDidUpdate() {
    this.checkVisible()
  }

  checkVisible() {
    const { panel } = this.props
    const currentVisible = panel.inited && panel.visible
    if (currentVisible !== this.lastVisible) {
      this.lastVisible = currentVisible
      if (this.lastVisible) {
        panel.skeleton.postEvent(SkeletonEvents.PANEL_SHOW, panel.name, panel)
      } else {
        panel.skeleton.postEvent(SkeletonEvents.PANEL_HIDE, panel.name, panel)
      }
    }
  }

  render() {
    const { panel, area } = this.props
    if (!panel.inited) {
      return null
    }
    const editor = panel.skeleton.editor
    const panelName = area ? `${area}-${panel.name}` : panel.name
    editor?.eventBus.emit('skeleton.panel.toggle', {
      name: panelName || '',
      status: panel.visible ? 'show' : 'hide',
    })
    return (
      <div
        className={classNames('lc-titled-panel', {
          hidden: !panel.visible,
        })}
        id={panelName}
        data-keep-visible-while-dragging={
          panel.config.props?.keepVisibleWhileDragging
        }
      >
        <PanelOperationRow panel={panel} />
        <PanelTitle panel={panel} />
        <div className="lc-panel-body">{panel.body}</div>
      </div>
    )
  }
}
observer(TitledPanelView)

export class PanelView extends Component<{
  panel: Panel
  area?: string
  hideOperationRow?: boolean
}> {
  private lastVisible = false

  componentDidMount() {
    this.checkVisible()
  }

  componentDidUpdate() {
    this.checkVisible()
  }

  checkVisible() {
    const { panel } = this.props
    const currentVisible = panel.inited && panel.visible
    if (currentVisible !== this.lastVisible) {
      this.lastVisible = currentVisible
      if (this.lastVisible) {
        panel.skeleton.postEvent(SkeletonEvents.PANEL_SHOW, panel.name, panel)
      } else {
        panel.skeleton.postEvent(SkeletonEvents.PANEL_HIDE, panel.name, panel)
      }
    }
  }

  render() {
    const { panel, area, hideOperationRow } = this.props
    if (!panel.inited) {
      return null
    }
    const editor = panel.skeleton.editor
    const panelName = area ? `${area}-${panel.name}` : panel.name
    editor?.eventBus.emit('skeleton.panel.toggle', {
      name: panelName || '',
      status: panel.visible ? 'show' : 'hide',
    })
    return (
      <div
        className={classNames('lc-panel', {
          hidden: !panel.visible,
        })}
        id={panelName}
        data-keep-visible-while-dragging={
          panel.config.props?.keepVisibleWhileDragging
        }
      >
        {!hideOperationRow && <PanelOperationRow panel={panel} />}
        {panel.body}
      </div>
    )
  }
}
observer(PanelView)

export class TabsPanelView extends Component<{
  container: WidgetContainer<Panel>
  // shouldHideSingleTab: whether to hide the tab when Tabs has only one tab.
  shouldHideSingleTab?: boolean
}> {
  render() {
    const { container } = this.props
    const titles: ReactElement[] = []
    const contents: ReactElement[] = []
    // Do not render Tabs when there is only one tab and shouldHideSingleTab is true
    if (this.props.shouldHideSingleTab && container.items.length === 1) {
      contents.push(
        <PanelView
          key={container.items[0].id}
          panel={container.items[0]}
          hideOperationRow
        />,
      )
    } else {
      container.items.forEach((item: any) => {
        titles.push(
          <PanelTitle key={item.id} panel={item} className="lc-tab-title" />,
        )
        contents.push(<PanelView key={item.id} panel={item} hideOperationRow />)
      })
    }

    if (!titles.length) {
      return contents
    }

    return (
      <div className="lc-tabs">
        <div
          className="lc-tabs-title"
          onClick={(e) => {
            const shell = e.currentTarget
            const t = e.target as Element
            let elt = shell.firstElementChild
            while (elt) {
              if (elt.contains(t)) {
                break
              }
              elt = elt.nextElementSibling
            }
            if (elt) {
              container.active((elt as any).dataset.name)
            }
          }}
        >
          {titles}
        </div>
        <div className="lc-tabs-content">{contents}</div>
      </div>
    )
  }
}
observer(TabsPanelView)

class PanelTitle extends Component<{ panel: Panel; className?: string }> {
  render() {
    const { panel, className } = this.props
    return (
      <div
        className={classNames('lc-panel-title', className, {
          actived: panel.actived,
        })}
        data-name={panel.name}
      >
        <Title title={panel.title || panel.name} />
        {panel.help ? <HelpTip help={panel.help} /> : null}
      </div>
    )
  }
}
observer(PanelTitle)

export class WidgetView extends Component<{ widget: IWidget }> {
  private lastVisible = false
  private lastDisabled: boolean | undefined = false

  componentDidMount() {
    this.checkVisible()
    this.checkDisabled()
  }

  componentDidUpdate() {
    this.checkVisible()
    this.checkDisabled()
  }

  checkVisible() {
    const { widget } = this.props
    const currentVisible = widget.visible
    if (currentVisible !== this.lastVisible) {
      this.lastVisible = currentVisible
      if (this.lastVisible) {
        widget.skeleton.postEvent(
          SkeletonEvents.WIDGET_SHOW,
          widget.name,
          widget,
        )
      } else {
        widget.skeleton.postEvent(
          SkeletonEvents.WIDGET_SHOW,
          widget.name,
          widget,
        )
      }
    }
  }

  checkDisabled() {
    const { widget } = this.props
    const currentDisabled = widget.disabled
    if (currentDisabled !== this.lastDisabled) {
      this.lastDisabled = currentDisabled
      if (this.lastDisabled) {
        widget.skeleton.postEvent(
          SkeletonEvents.WIDGET_DISABLE,
          widget.name,
          widget,
        )
      } else {
        widget.skeleton.postEvent(
          SkeletonEvents.WIDGET_ENABLE,
          widget.name,
          widget,
        )
      }
    }
  }

  render() {
    const { widget } = this.props
    if (!widget.visible) {
      return null
    }
    if (widget.disabled) {
      return <div className="lc-widget-disabled">{widget.body}</div>
    }
    return widget.body
  }
}
observer(WidgetView)
