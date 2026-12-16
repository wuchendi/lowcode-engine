import { EventEmitter } from './event-emitter'

/** Changes that belong together: who draws them waits for the last one. */
export class TransactionManager {
  private readonly emitter = new EventEmitter()

  executeTransaction(fn: () => void): void {
    try {
      fn()
    } finally {
      this.emitter.emit('end')
    }
  }

  onEndTransaction(fn: () => void): () => void {
    this.emitter.on('end', fn)
    return () => {
      this.emitter.off('end', fn)
    }
  }
}
