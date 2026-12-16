import type { IEventBus } from '@cdlab996/lowcode-engine-core'
import { createModuleEventBus } from '@cdlab996/lowcode-engine-core'
import type { Stage } from '../../stage'

export default class StageChain {
  private emitter: IEventBus

  private stage: Stage

  constructor(stage: Stage) {
    this.emitter = createModuleEventBus('StageChain')
    this.stage = stage
  }

  stagePush(stage: Stage | undefined) {
    if (!stage) return
    stage.previous = this.stage
    stage.setRefer(this.stage, 'left')
    this.stage = stage
    this.emitter.emit('stagechange')
  }

  stageBack() {
    const stage = this.stage.previous
    if (!stage) return
    stage.setRefer(this.stage, 'right')
    this.stage = stage
    this.emitter.emit('stagechange')
  }

  /**
   * Go back to the beginning
   */
  stageBackToRoot() {
    let rootStage = this.stage.previous
    while (rootStage && !rootStage.isRoot) {
      rootStage = rootStage.previous
    }
    if (!rootStage) return
    rootStage.setRefer(this.stage, 'right')
    this.stage = rootStage
    this.emitter.emit('stagechange')
  }

  getCurrentStage() {
    return this.stage
  }

  onStageChange(func: () => void) {
    this.emitter.on('stagechange', func)
    return () => {
      this.emitter.removeListener('stagechange', func)
    }
  }
}
