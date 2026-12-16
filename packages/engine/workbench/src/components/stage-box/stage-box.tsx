import { observer } from '@cdlab996/lowcode-shared/react'
import classNames from 'classnames'
import type React from 'react'
import { Component } from 'react'
import { Stage as StageModel } from '../../stage'
import type { Workbench } from '../../workbench'
import PopupService, { PopupPipe } from '../popup'
import Stage from './stage'
import StageChain from './stage-chain'

export const StageBoxDefaultProps = {}

export type StageBoxProps = typeof StageBoxDefaultProps & {
  stageChain?: StageChain
  className?: string
  children: React.ReactNode
  workbench: Workbench
  target?: unknown
}

type WillDetachMember = () => void

export default class StageBox extends Component<StageBoxProps> {
  static defaultProps = StageBoxDefaultProps

  static displayName = 'StageBox'

  private stageChain: StageChain

  private willDetach: WillDetachMember[] = []

  private shell: HTMLElement | null

  private popupPipe = new PopupPipe()

  private pipe = this.popupPipe.create()

  constructor(props: StageBoxProps) {
    super(props)
    const { stageChain, children } = this.props
    this.stageChain =
      stageChain ?? new StageChain(new StageModel(children, undefined, true))
    this.willDetach.push(
      this.stageChain.onStageChange(() => this.forceUpdate()),
    )
  }

  componentDidMount() {
    const { shell } = this

    /**
     * Walk up the tree to find the target
     * @param node node
     * @returns the node's dataset.stageTarget
     */
    const getTarget = (node: HTMLElement | null): null | string => {
      if (
        !node ||
        !shell?.contains(node) ||
        (node.nodeName === 'A' && node.getAttribute('href'))
      ) {
        return null
      }

      const target = node.dataset ? node.dataset.stageTarget : null
      if (target) {
        return target
      }
      return getTarget(node.parentNode as HTMLElement)
    }

    const click = (e: MouseEvent) => {
      const target = getTarget(e.target as HTMLElement)
      if (!target) {
        return
      }

      if (target === 'stageback') {
        this.stageChain.stageBack()
      } else if (target === 'stageexit') {
        this.stageChain.stageBackToRoot()
      } else {
        this.stageChain.stagePush(this.props.workbench.stages.get(target))
      }
    }

    shell?.addEventListener('click', click, false)
    this.willDetach.push(() =>
      shell?.removeEventListener('click', click, false),
    )
  }

  componentWillUnmount() {
    if (this.willDetach) {
      this.willDetach.forEach((off: () => void) => off())
    }
  }

  render() {
    const className = classNames('skeleton-stagebox', this.props.className)
    const stage = this.stageChain.getCurrentStage()
    const refer = stage.takeRefer()

    let contentCurrent: React.ReactNode = null
    let contentRefer: React.ReactNode = null

    if (refer) {
      contentCurrent = (
        <Stage
          key={stage.id}
          stage={stage}
          direction={refer.direction}
          current
        />
      )
      contentRefer = (
        <Stage
          key={refer.stage.id}
          stage={refer.stage}
          direction={refer.direction}
        />
      )
    } else {
      contentCurrent = <Stage key={stage.id} stage={stage} current />
    }

    return (
      <div
        ref={(ref) => {
          this.shell = ref
        }}
        className={className}
      >
        <PopupService popupPipe={this.popupPipe}>
          {contentRefer}
          {contentCurrent}
        </PopupService>
      </div>
    )
  }
}
observer(StageBox)
