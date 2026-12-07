import type { IEventBus } from '@cdlab996/lowcode-editor-core'
import { createModuleEventBus } from '@cdlab996/lowcode-editor-core'
import type { Stage as StageWidget } from '../../widget/stage'

export default class StageChain {
  private emitter: IEventBus

  private stage: StageWidget

  constructor(stage: StageWidget) {
    this.emitter = createModuleEventBus('StageChain')
    this.stage = stage
  }

  stagePush(stage: StageWidget | null) {
    if (!stage) return
    stage.setPrevious(this.stage)
    stage.setReferLeft(this.stage)
    this.stage = stage
    this.emitter.emit('stagechange')
  }

  stageBack() {
    const stage = this.stage.getPrevious()
    if (!stage) return
    stage.setReferRight(this.stage)
    this.stage = stage
    this.emitter.emit('stagechange')
  }

  /**
   * Go back to the beginning
   */
  stageBackToRoot() {
    let rootStage = this.stage.getPrevious()
    while (rootStage && !rootStage.isRoot) {
      rootStage = rootStage.getPrevious()
    }
    if (!rootStage) return
    rootStage.setReferRight(this.stage)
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
