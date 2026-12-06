import { observer } from '@cdlab996/lowcode-editor-core'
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

type Pane = 'left' | 'center' | 'right'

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
  /** The panes of the splitter in their order, as last rendered. */
  private panes: Pane[] = []

  constructor(props: any) {
    super(props)
    const { config, components, skeleton } = this.props
    skeleton.buildFromConfig(config, components)
    this.state = readPaneSizes()
  }

  private toPaneSizes(sizes: number[]): Partial<PaneSizes> {
    const result: Partial<PaneSizes> = {}
    this.panes.forEach((pane, index) => {
      if (pane === 'left') result.leftPaneWidth = sizes[index]
      if (pane === 'right') result.rightAreaWidth = sizes[index]
    })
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
    const showLeft = leftFixedArea.visible
    const showRight = !rightArea.isEmpty() && rightArea.visible
    this.panes = [
      ...(showLeft ? ['left' as const] : []),
      'center' as const,
      ...(showRight ? ['right' as const] : []),
    ]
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
                {showLeft && (
                  <Splitter.Panel
                    size={leftPaneWidth}
                    min={LEFT_PANE_SIZE.min}
                    max={LEFT_PANE_SIZE.max}
                  >
                    <LeftFixedPane area={leftFixedArea} />
                  </Splitter.Panel>
                )}
                <Splitter.Panel min={CENTER_MIN_SIZE}>
                  <div className="lc-workbench-center">
                    <Toolbar area={skeleton.toolbar} />
                    <MainArea area={skeleton.mainArea} />
                    <BottomArea area={skeleton.bottomArea} />
                  </div>
                </Splitter.Panel>
                {showRight && (
                  <Splitter.Panel
                    size={rightAreaWidth}
                    min={RIGHT_AREA_SIZE.min}
                    max={RIGHT_AREA_SIZE.max}
                  >
                    <RightArea area={rightArea} />
                  </Splitter.Panel>
                )}
              </Splitter>
            </div>
          </SkeletonContext.Provider>
        </div>
      </div>
    )
  }
}
observer(Workbench)
