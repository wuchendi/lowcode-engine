import type {
  Detecting as InnerDetecting,
  IDocumentModel as InnerDocumentModel,
  INode as InnerNode,
} from '@cdlab996/lowcode-designer'
import type {
  IPublicModelDetecting,
  IPublicModelNode,
  IPublicTypeDisposable,
} from '@cdlab996/lowcode-types'
import { detectingSymbol, documentSymbol } from '../symbols'
import { Node as ShellNode } from './node'

export class Detecting implements IPublicModelDetecting {
  private readonly [documentSymbol]: InnerDocumentModel
  private readonly [detectingSymbol]: InnerDetecting

  constructor(document: InnerDocumentModel) {
    this[documentSymbol] = document
    this[detectingSymbol] = document.designer?.detecting
  }

  /**
   * Whether hovering in the outline tree shows the hover effect
   */
  get enable(): boolean {
    return this[detectingSymbol].enable
  }

  /**
   * The currently hovered node
   */
  get current() {
    return ShellNode.create(this[detectingSymbol].current)
  }

  /**
   * Hover the given node
   * @param id node id
   */
  capture(id: string) {
    this[detectingSymbol].capture(this[documentSymbol].getNode(id))
  }

  /**
   * Leave the given hovered node
   * @param id node id
   */
  release(id: string) {
    this[detectingSymbol].release(this[documentSymbol].getNode(id))
  }

  /**
   * Clear the hover state
   */
  leave() {
    this[detectingSymbol].leave(this[documentSymbol])
  }

  onDetectingChange(
    fn: (node: IPublicModelNode | null) => void,
  ): IPublicTypeDisposable {
    const innerFn = (innerNode: InnerNode) => {
      const shellNode = ShellNode.create(innerNode)
      fn(shellNode)
    }
    return this[detectingSymbol].onDetectingChange(innerFn)
  }
}
