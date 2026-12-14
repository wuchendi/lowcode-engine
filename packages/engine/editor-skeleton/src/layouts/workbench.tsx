import { observer } from '@cdlab996/lowcode-shared/react'
import { Splitter } from 'antd'
import classNames from 'classnames'
import { Component } from 'react'
import type { ISkeleton } from '../skeleton'
import BottomArea from './bottom-area'
import LeftArea from './left-area'
import LeftFixedPane from './left-fixed-pane'
import LeftFloatPane from './left-float-pane'
import MainArea from './main-area'
import type { PaneSizes } from './pane-size'
import {
  CENTER_MIN_SIZE,
  LEFT_PANE_SIZE,
  RIGHT_AREA_SIZE,
  readPaneSizes,
  writePaneSizes,
} from './pane-size'
import RightArea from './right-area'
import Toolbar from './toolbar'
import TopArea from './top-area'
import './workbench.css'
import type { EditorConfig, PluginClassSet } from '@cdlab996/lowcode-types'
import { SkeletonContext } from '../context'

export class Workbench extends Component<
  {
    skeleton: ISkeleton
    config?: EditorConfig
    components?: PluginClassSet
    className?: string
    topAreaItemClassName?: string
  },
  PaneSizes
> {
  constructor(props: any) {
    super(props)
    const { config, components, skeleton } = this.props
    skeleton.buildFromConfig(config, components)
    this.state = readPaneSizes()
  }

  private get showLeft() {
    return this.props.skeleton.leftFixedArea.visible
  }

  private get showRight() {
    const { rightArea } = this.props.skeleton
    return !rightArea.isEmpty() && rightArea.visible
  }

  /** The widths of the side panes; a hidden one, 0 in the splitter, keeps its own. */
  private toPaneSizes([left, , right]: number[]): Partial<PaneSizes> {
    const result: Partial<PaneSizes> = {}
    if (this.showLeft) result.leftPaneWidth = left
    if (this.showRight) result.rightAreaWidth = right
    return result
  }

  private setDraggingEvents(disabled: boolean) {
    this.props.skeleton.editor.eventBus.emit(
      'designer.builtinSimulator.disabledEvents',
      disabled,
    )
  }

  private handleResizeStart = () => {
    this.setDraggingEvents(true)
  }

  private handleResize = (sizes: number[]) => {
    this.setState(this.toPaneSizes(sizes) as PaneSizes)
  }

  private handleResizeEnd = (sizes: number[]) => {
    this.setDraggingEvents(false)
    writePaneSizes(this.toPaneSizes(sizes))
  }

  render() {
    const { skeleton, className, topAreaItemClassName } = this.props
    const { leftPaneWidth, rightAreaWidth } = this.state
    const { leftFixedArea, rightArea } = skeleton
    const { showLeft, showRight } = this
    // Always three panels: the splitter keys them by index, so adding or
    // removing the left one would remount the center, and the canvas with it
    return (
      <div className="lc-workbench-scroller">
        <div className={classNames('lc-workbench', className)}>
          <SkeletonContext.Provider value={this.props.skeleton}>
            <TopArea
              area={skeleton.topArea}
              itemClassName={topAreaItemClassName}
            />
            <div className="lc-workbench-body">
              <LeftArea area={skeleton.leftArea} />
              <LeftFloatPane area={skeleton.leftFloatArea} />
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
                  {showLeft && <LeftFixedPane area={leftFixedArea} />}
                </Splitter.Panel>
                <Splitter.Panel min={CENTER_MIN_SIZE}>
                  <div className="lc-workbench-center">
                    <Toolbar area={skeleton.toolbar} />
                    <MainArea area={skeleton.mainArea} />
                    <BottomArea area={skeleton.bottomArea} />
                  </div>
                </Splitter.Panel>
                <Splitter.Panel
                  className={showRight ? undefined : 'lc-workbench-pane-hidden'}
                  size={showRight ? rightAreaWidth : 0}
                  min={RIGHT_AREA_SIZE.min}
                  max={RIGHT_AREA_SIZE.max}
                  resizable={showRight}
                >
                  {showRight && <RightArea area={rightArea} />}
                </Splitter.Panel>
              </Splitter>
            </div>
          </SkeletonContext.Provider>
        </div>
      </div>
    )
  }
}
observer(Workbench)
