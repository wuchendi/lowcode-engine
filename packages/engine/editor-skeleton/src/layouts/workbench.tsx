import { observer } from '@cdlab996/lowcode-editor-core'
import classNames from 'classnames'
import { Component } from 'react'
import type { ISkeleton } from '../skeleton'
import BottomArea from './bottom-area'
import LeftArea from './left-area'
import LeftFixedPane from './left-fixed-pane'
import LeftFloatPane from './left-float-pane'
import MainArea from './main-area'
import RightArea from './right-area'
import Toolbar from './toolbar'
import TopArea from './top-area'
import './workbench.css'
import type { EditorConfig, PluginClassSet } from '@cdlab996/lowcode-types'
import { SkeletonContext } from '../context'

export class Workbench extends Component<{
  skeleton: ISkeleton
  config?: EditorConfig
  components?: PluginClassSet
  className?: string
  topAreaItemClassName?: string
}> {
  constructor(props: any) {
    super(props)
    const { config, components, skeleton } = this.props
    skeleton.buildFromConfig(config, components)
  }

  render() {
    const { skeleton, className, topAreaItemClassName } = this.props
    return (
      <div className={classNames('lc-workbench', className)}>
        <SkeletonContext.Provider value={this.props.skeleton}>
          <TopArea
            area={skeleton.topArea}
            itemClassName={topAreaItemClassName}
          />
          <div className="lc-workbench-body">
            <LeftArea area={skeleton.leftArea} />
            <LeftFloatPane area={skeleton.leftFloatArea} />
            <LeftFixedPane area={skeleton.leftFixedArea} />
            <div className="lc-workbench-center">
              <Toolbar area={skeleton.toolbar} />
              <MainArea area={skeleton.mainArea} />
              <BottomArea area={skeleton.bottomArea} />
            </div>
            <RightArea area={skeleton.rightArea} />
          </div>
        </SkeletonContext.Provider>
      </div>
    )
  }
}
observer(Workbench)
