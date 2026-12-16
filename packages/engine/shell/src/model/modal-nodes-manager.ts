import type {
  IModalNodesManager as InnerModalNodesManager,
  INode as InnerNode,
} from '@cdlab996/lowcode-designer'
import type {
  DocumentNode,
  ModalNodesManager as PublicModalNodesManager,
} from '@cdlab996/lowcode-types'
import { modalNodesManagerSymbol, nodeSymbol } from '../symbols'
import { Node as ShellNode } from './node'

export class ModalNodesManager implements PublicModalNodesManager {
  private readonly [modalNodesManagerSymbol]: InnerModalNodesManager

  constructor(modalNodesManager: InnerModalNodesManager) {
    this[modalNodesManagerSymbol] = modalNodesManager
  }

  static create(
    modalNodesManager: InnerModalNodesManager | null,
  ): PublicModalNodesManager | null {
    if (!modalNodesManager) {
      return null
    }
    return new ModalNodesManager(modalNodesManager)
  }

  /**
   * Get the modal nodes
   */
  getModalNodes(): DocumentNode[] {
    const innerNodes = this[modalNodesManagerSymbol].getModalNodes()
    const shellNodes: DocumentNode[] = []
    innerNodes?.forEach((node: InnerNode) => {
      const shellNode = ShellNode.create(node)
      if (shellNode) {
        shellNodes.push(shellNode)
      }
    })
    return shellNodes
  }

  /**
   * Get the currently visible modal node
   */
  getVisibleModalNode(): DocumentNode | null {
    return ShellNode.create(this[modalNodesManagerSymbol].getVisibleModalNode())
  }

  /**
   * Hide the modal nodes
   */
  hideModalNodes(): void {
    this[modalNodesManagerSymbol].hideModalNodes()
  }

  /**
   * Make the given node visible
   * @param node Node
   */
  setVisible(node: DocumentNode): void {
    this[modalNodesManagerSymbol].setVisible((node as any)[nodeSymbol])
  }

  /**
   * Make the given node invisible
   * @param node Node
   */
  setInvisible(node: DocumentNode): void {
    this[modalNodesManagerSymbol].setInvisible((node as any)[nodeSymbol])
  }
}
