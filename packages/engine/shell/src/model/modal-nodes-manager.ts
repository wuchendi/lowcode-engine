import type {
  IModalNodesManager as InnerModalNodesManager,
  INode as InnerNode,
} from '@cdlab996/lowcode-designer'
import type {
  IPublicModelModalNodesManager,
  IPublicModelNode,
} from '@cdlab996/lowcode-types'
import { modalNodesManagerSymbol, nodeSymbol } from '../symbols'
import { Node as ShellNode } from './node'

export class ModalNodesManager implements IPublicModelModalNodesManager {
  private readonly [modalNodesManagerSymbol]: InnerModalNodesManager

  constructor(modalNodesManager: InnerModalNodesManager) {
    this[modalNodesManagerSymbol] = modalNodesManager
  }

  static create(
    modalNodesManager: InnerModalNodesManager | null,
  ): IPublicModelModalNodesManager | null {
    if (!modalNodesManager) {
      return null
    }
    return new ModalNodesManager(modalNodesManager)
  }

  /**
   * Set the modal nodes and fire the internal event
   */
  setNodes(): void {
    this[modalNodesManagerSymbol].setNodes()
  }

  /**
   * Get the modal nodes
   */
  getModalNodes(): IPublicModelNode[] {
    const innerNodes = this[modalNodesManagerSymbol].getModalNodes()
    const shellNodes: IPublicModelNode[] = []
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
  getVisibleModalNode(): IPublicModelNode | null {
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
  setVisible(node: IPublicModelNode): void {
    this[modalNodesManagerSymbol].setVisible((node as any)[nodeSymbol])
  }

  /**
   * Make the given node invisible
   * @param node Node
   */
  setInvisible(node: IPublicModelNode): void {
    this[modalNodesManagerSymbol].setInvisible((node as any)[nodeSymbol])
  }
}
