import { observer } from '@cdlab996/lowcode-shared/react'
import { Splitter } from 'antd'
import classNames from 'classnames'
import { Component } from 'react'
import type { Workbench } from '../workbench'
import { BottomArea } from './bottom-area'
import { LeftArea } from './left-area'
import { LeftFloatPane } from './left-float-pane'
import { LeftPinnedPane } from './left-pinned-pane'
import { MainArea } from './main-area'
import type { PaneSizes } from './pane-size'
import {
  CENTER_MIN_SIZE,
  LEFT_PANE_SIZE,
  RIGHT_AREA_SIZE,
  readPaneSizes,
  writePaneSizes,
} from './pane-size'
import { RightArea } from './right-area'
import { SubTopArea } from './sub-top-area'
import { Toolbar } from './toolbar'
import { TopArea } from './top-area'
import './workbench.css'

export class WorkbenchView extends Component<
  {
    workbench: Workbench
    className?: string
    topAreaItemClassName?: string
  },
  PaneSizes
> {
  constructor(props: any) {
    super(props)
    this.state = readPaneSizes(this.props.workbench.config)
  }

  private get showLeft() {
    return !!this.props.workbench.openLeftPanel(true)
  }

  private get showRight() {
    return this.props.workbench.panelsOf('right').some((panel) => panel.visible)
  }

  /** The widths of the side panes; a hidden one, 0 in the splitter, keeps its own. */
  private toPaneSizes([left, , right]: number[]): Partial<PaneSizes> {
    const result: Partial<PaneSizes> = {}
    if (this.showLeft) result.leftPaneWidth = left
    if (this.showRight) result.rightAreaWidth = right
    return result
  }

  private setDraggingEvents(disabled: boolean) {
    this.props.workbench.events.emit('canvas:disabledEvents', disabled)
  }

  private handleResizeStart = () => {
    this.setDraggingEvents(true)
  }

  private handleResize = (sizes: number[]) => {
    this.setState(this.toPaneSizes(sizes) as PaneSizes)
  }

  private handleResizeEnd = (sizes: number[]) => {
    this.setDraggingEvents(false)
    writePaneSizes(this.props.workbench.config, this.toPaneSizes(sizes))
  }

  render() {
    const { workbench, className, topAreaItemClassName } = this.props
    const { leftPaneWidth, rightAreaWidth } = this.state
    const { showLeft, showRight } = this
    // Always three panels: the splitter keys them by index, so adding or
    // removing the left one would remount the center, and the canvas with it
    return (
      <div className="lc-workbench-scroller">
        <div className={classNames('lc-workbench', className)}>
          <TopArea workbench={workbench} itemClassName={topAreaItemClassName} />
          <SubTopArea
            workbench={workbench}
            itemClassName={topAreaItemClassName}
          />
          <div className="lc-workbench-body">
            <LeftArea workbench={workbench} />
            <LeftFloatPane workbench={workbench} />
            <Splitter
              className="lc-workbench-splitter"
              onResizeStart={this.handleResizeStart}
              onResize={this.handleResize}
              onResizeEnd={this.handleResizeEnd}
            >
              <Splitter.Panel
                className={showLeft ? undefined : 'lc-workbench-pane-hidden'}
                size={showLeft ? leftPaneWidth : 0}
                min={LEFT_PANE_SIZE.min}
                max={LEFT_PANE_SIZE.max}
                resizable={showLeft}
              >
                {showLeft && <LeftPinnedPane workbench={workbench} />}
              </Splitter.Panel>
              <Splitter.Panel min={CENTER_MIN_SIZE}>
                <div className="lc-workbench-center">
                  <Toolbar workbench={workbench} />
                  <MainArea workbench={workbench} />
                  <BottomArea workbench={workbench} />
                </div>
              </Splitter.Panel>
              <Splitter.Panel
                className={showRight ? undefined : 'lc-workbench-pane-hidden'}
                size={showRight ? rightAreaWidth : 0}
                min={RIGHT_AREA_SIZE.min}
                max={RIGHT_AREA_SIZE.max}
                resizable={showRight}
              >
                {showRight && <RightArea workbench={workbench} />}
              </Splitter.Panel>
            </Splitter>
          </div>
        </div>
      </div>
    )
  }
}
observer(WorkbenchView)
