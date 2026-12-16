import type { IExclusiveGroup } from '@cdlab996/lowcode-designer'
import type { DocumentNode, ExclusiveGroup } from '@cdlab996/lowcode-types'
import { conditionGroupSymbol, nodeSymbol } from '../symbols'
import { Node } from './node'

export class ConditionGroup implements ExclusiveGroup {
  private [conditionGroupSymbol]: IExclusiveGroup | null

  constructor(conditionGroup: IExclusiveGroup | null) {
    this[conditionGroupSymbol] = conditionGroup
  }

  get id() {
    return this[conditionGroupSymbol]?.id
  }

  get title() {
    return this[conditionGroupSymbol]?.title
  }

  get firstNode() {
    return Node.create(this[conditionGroupSymbol]?.firstNode)
  }

  setVisible(node: DocumentNode) {
    this[conditionGroupSymbol]?.setVisible(
      (node as any)[nodeSymbol] ? (node as any)[nodeSymbol] : node,
    )
  }

  static create(conditionGroup: IExclusiveGroup | null) {
    if (!conditionGroup) {
      return null
    }
    if (conditionGroup[conditionGroupSymbol]) {
      return (conditionGroup as any)[conditionGroupSymbol]
    }
    const shellConditionGroup = new ConditionGroup(conditionGroup)
    // @ts-expect-error
    shellConditionGroup[conditionGroupSymbol] = shellConditionGroup
    return shellConditionGroup
  }
}
