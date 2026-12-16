import type {
  ActiveTarget,
  IActiveTracker as InnerActiveTracker,
} from '@cdlab996/lowcode-designer'
import type {
  DocumentNode,
  ActiveTarget as PublicActiveTarget,
  ActiveTracker as PublicActiveTracker,
} from '@cdlab996/lowcode-types'
import { nodeSymbol } from '../symbols'
import { Node as ShellNode } from './node'

const activeTrackerSymbol = Symbol('activeTracker')

export class ActiveTracker implements PublicActiveTracker {
  private readonly [activeTrackerSymbol]: InnerActiveTracker

  constructor(innerTracker: InnerActiveTracker) {
    this[activeTrackerSymbol] = innerTracker
  }

  get target() {
    const _target = this[activeTrackerSymbol]._target

    if (!_target) {
      return null
    }

    const { node: innerNode, detail, instance } = _target
    const publicNode = ShellNode.create(innerNode)
    return {
      node: publicNode!,
      detail,
      instance,
    }
  }

  onChange(fn: (target: PublicActiveTarget) => void): () => void {
    if (!fn) {
      return () => {}
    }
    return this[activeTrackerSymbol].onChange((t: ActiveTarget) => {
      const { node: innerNode, detail, instance } = t
      const publicNode = ShellNode.create(innerNode)
      const publicActiveTarget = {
        node: publicNode!,
        detail,
        instance,
      }
      fn(publicActiveTarget)
    })
  }

  track(node: DocumentNode) {
    this[activeTrackerSymbol].track((node as any)[nodeSymbol])
  }
}
