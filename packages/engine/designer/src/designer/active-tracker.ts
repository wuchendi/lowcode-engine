import type { IEventBus } from '@cdlab996/lowcode-engine-core'
import { createModuleEventBus } from '@cdlab996/lowcode-engine-core'
import type {
  ActiveTarget as PublicActiveTarget,
  ActiveTracker as PublicActiveTracker,
} from '@cdlab996/lowcode-types'
import { isNode } from '@cdlab996/lowcode-utils'
import { shallowRef } from '@vue/reactivity'
import type { INode } from '../document/node/node'

export interface IActiveTracker
  extends Omit<PublicActiveTracker, 'track' | 'onChange' | 'target'> {
  _target?: ActiveTarget

  track(originalTarget: ActiveTarget | INode): void

  onChange(fn: (target: ActiveTarget) => void): () => void
}

export interface ActiveTarget extends Omit<PublicActiveTarget, 'node'> {
  node: INode
}

export class ActiveTracker implements IActiveTracker {
  private readonly target = shallowRef<ActiveTarget>()

  get _target() {
    return this.target.value
  }

  private emitter: IEventBus = createModuleEventBus('ActiveTracker')

  track(originalTarget: ActiveTarget | INode) {
    let target = originalTarget as ActiveTarget
    if (isNode(originalTarget)) {
      target = { node: originalTarget as INode }
    }
    this.target.value = target
    this.emitter.emit('change', target)
  }

  get currentNode() {
    return (this._target as ActiveTarget)?.node
  }

  get detail() {
    return (this._target as ActiveTarget)?.detail
  }

  get instance() {
    return (this._target as ActiveTarget)?.instance
  }

  onChange(fn: (target: ActiveTarget) => void): () => void {
    this.emitter.addListener('change', fn)
    return () => {
      this.emitter.removeListener('change', fn)
    }
  }
}
