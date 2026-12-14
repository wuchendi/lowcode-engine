import { IPublicEnumTransitionType } from '@cdlab996/lowcode-types'
import { EventEmitter } from './event-emitter'

class TransactionManager {
  emitter = new EventEmitter()

  executeTransaction = (
    fn: () => void,
    type: IPublicEnumTransitionType = IPublicEnumTransitionType.REPAINT,
  ): void => {
    this.emitter.emit(`[${type}]startTransaction`)
    fn()
    this.emitter.emit(`[${type}]endTransaction`)
  }

  onStartTransaction = (
    fn: () => void,
    type: IPublicEnumTransitionType = IPublicEnumTransitionType.REPAINT,
  ): (() => void) => {
    this.emitter.on(`[${type}]startTransaction`, fn)
    return () => {
      this.emitter.off(`[${type}]startTransaction`, fn)
    }
  }

  onEndTransaction = (
    fn: () => void,
    type: IPublicEnumTransitionType = IPublicEnumTransitionType.REPAINT,
  ): (() => void) => {
    this.emitter.on(`[${type}]endTransaction`, fn)
    return () => {
      this.emitter.off(`[${type}]endTransaction`, fn)
    }
  }
}

export const transactionManager = new TransactionManager()
