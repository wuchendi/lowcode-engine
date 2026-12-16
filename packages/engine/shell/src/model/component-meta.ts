import type {
  INode,
  IComponentMeta as InnerComponentMeta,
} from '@cdlab996/lowcode-designer'
import type {
  Advanced,
  DocumentNode,
  FieldConfig,
  I18nData,
  IconType,
  NodeData,
  NodeSchema,
  NpmInfo,
  ComponentMeta as PublicComponentMeta,
  TransformedComponentMetadata,
} from '@cdlab996/lowcode-types'
import type { ReactElement } from 'react'
import { componentMetaSymbol, nodeSymbol } from '../symbols'

export class ComponentMeta implements PublicComponentMeta {
  private readonly [componentMetaSymbol]: InnerComponentMeta

  isComponentMeta = true

  constructor(componentMeta: InnerComponentMeta) {
    this[componentMetaSymbol] = componentMeta
  }

  static create(
    componentMeta: InnerComponentMeta | null | undefined,
  ): PublicComponentMeta | null {
    if (!componentMeta) {
      return null
    }
    return new ComponentMeta(componentMeta)
  }

  /**
   * Component name
   */
  get componentName(): string {
    return this[componentMetaSymbol].componentName
  }

  /**
   * Whether this is a container component
   */
  get isContainer(): boolean {
    return this[componentMetaSymbol].isContainer
  }

  /**
   * Whether this is a modal component
   */
  get isModal(): boolean {
    return this[componentMetaSymbol].isModal
  }

  /**
   * Metadata configure
   */
  get configure(): FieldConfig[] {
    return this[componentMetaSymbol].configure
  }

  /**
   * Title
   */
  get title(): string | I18nData | ReactElement {
    return this[componentMetaSymbol].title
  }

  /**
   * Icon
   */
  get icon(): IconType {
    return this[componentMetaSymbol].icon
  }

  /**
   * Component npm info
   */
  get npm(): NpmInfo {
    return this[componentMetaSymbol].npm
  }

  get availableActions(): any {
    return this[componentMetaSymbol].availableActions
  }

  get advanced(): Advanced {
    return this[componentMetaSymbol].advanced
  }

  /**
   * Get the metadata
   * @returns
   */
  getMetadata(): TransformedComponentMetadata {
    return this[componentMetaSymbol].getMetadata()
  }

  /**
   * check if the current node could be placed in parent node
   * @param my
   * @param parent
   * @returns
   */
  checkNestingUp(my: DocumentNode | NodeData, parent: INode): boolean {
    const curNode = (my as any).isNode ? (my as any)[nodeSymbol] : my
    return this[componentMetaSymbol].checkNestingUp(curNode as any, parent)
  }

  /**
   * check if the target node(s) could be placed in current node
   * @param my
   * @param parent
   * @returns
   */
  checkNestingDown(
    my: DocumentNode | NodeData,
    target: NodeSchema | DocumentNode | NodeSchema[],
  ) {
    const curNode = (my as any)?.isNode ? (my as any)[nodeSymbol] : my
    return this[componentMetaSymbol].checkNestingDown(
      curNode as any,
      (target as any)[nodeSymbol] || target,
    )
  }

  refreshMetadata(): void {
    this[componentMetaSymbol].refreshMetadata()
  }
}
