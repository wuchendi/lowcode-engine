import type {
  INode,
  IComponentMeta as InnerComponentMeta,
} from '@cdlab996/lowcode-designer'
import type {
  IPublicModelComponentMeta,
  IPublicModelNode,
  IPublicTypeAdvanced,
  IPublicTypeFieldConfig,
  IPublicTypeI18nData,
  IPublicTypeIconType,
  IPublicTypeNodeData,
  IPublicTypeNodeSchema,
  IPublicTypeNpmInfo,
  IPublicTypeTransformedComponentMetadata,
} from '@cdlab996/lowcode-types'
import type { ReactElement } from 'react'
import { componentMetaSymbol, nodeSymbol } from '../symbols'

export class ComponentMeta implements IPublicModelComponentMeta {
  private readonly [componentMetaSymbol]: InnerComponentMeta

  isComponentMeta = true

  constructor(componentMeta: InnerComponentMeta) {
    this[componentMetaSymbol] = componentMeta
  }

  static create(
    componentMeta: InnerComponentMeta | null | undefined,
  ): IPublicModelComponentMeta | null {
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
   * Whether this is a minimal render unit.
   * When the component needs to re-render:
   *  if it is a minimal render unit, only this component is rendered;
   *  otherwise the nearest minimal render unit above it is re-rendered, up to the root node.
   */
  get isMinimalRenderUnit(): boolean {
    return this[componentMetaSymbol].isMinimalRenderUnit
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
  get configure(): IPublicTypeFieldConfig[] {
    return this[componentMetaSymbol].configure
  }

  /**
   * Title
   */
  get title(): string | IPublicTypeI18nData | ReactElement {
    return this[componentMetaSymbol].title
  }

  /**
   * Icon
   */
  get icon(): IPublicTypeIconType {
    return this[componentMetaSymbol].icon
  }

  /**
   * Component npm info
   */
  get npm(): IPublicTypeNpmInfo {
    return this[componentMetaSymbol].npm
  }

  get availableActions(): any {
    return this[componentMetaSymbol].availableActions
  }

  get advanced(): IPublicTypeAdvanced {
    return this[componentMetaSymbol].advanced
  }

  /**
   * Set the npm info
   * @param npm
   */
  setNpm(npm: IPublicTypeNpmInfo): void {
    this[componentMetaSymbol].setNpm(npm)
  }

  /**
   * Get the metadata
   * @returns
   */
  getMetadata(): IPublicTypeTransformedComponentMetadata {
    return this[componentMetaSymbol].getMetadata()
  }

  /**
   * check if the current node could be placed in parent node
   * @param my
   * @param parent
   * @returns
   */
  checkNestingUp(
    my: IPublicModelNode | IPublicTypeNodeData,
    parent: INode,
  ): boolean {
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
    my: IPublicModelNode | IPublicTypeNodeData,
    target: IPublicTypeNodeSchema | IPublicModelNode | IPublicTypeNodeSchema[],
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
