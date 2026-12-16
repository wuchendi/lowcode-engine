import type { ReactElement } from 'react'
import type {
  IPublicTypeAdvanced,
  IPublicTypeComponentAction,
  IPublicTypeFieldConfig,
  IPublicTypeI18nData,
  IPublicTypeIconType,
  IPublicTypeNodeData,
  IPublicTypeNodeSchema,
  IPublicTypeNpmInfo,
  IPublicTypeTransformedComponentMetadata,
} from '../type'
import type { IPublicModelNode } from './node'

export interface IPublicModelComponentMeta<Node = IPublicModelNode> {
  /**
   * component name
   */
  get componentName(): string

  /**
   * is container node or not
   */
  get isContainer(): boolean

  /**
   * check if this is a modal component or not.
   */
  get isModal(): boolean

  /**
   * get configs for Settings Panel
   */
  get configure(): IPublicTypeFieldConfig[]

  /**
   * title for this component
   */
  get title(): string | IPublicTypeI18nData | ReactElement

  /**
   * icon config for this component
   */
  get icon(): IPublicTypeIconType

  /**
   * npm informations
   */
  get npm(): IPublicTypeNpmInfo

  /**
   * available actions
   */
  get availableActions(): IPublicTypeComponentAction[]

  /**
   * configure.advanced
   * @since v1.1.0
   */
  get advanced(): IPublicTypeAdvanced

  /**
   * get component metadata
   */
  getMetadata(): IPublicTypeTransformedComponentMetadata

  /**
   * check if the current node could be placed in parent node
   * @param my current node
   * @param parent parent node
   */
  checkNestingUp(my: Node | IPublicTypeNodeData, parent: any): boolean

  /**
   * check if the target node(s) could be placed in current node
   * @param my current node
   * @param parent parent node
   */
  checkNestingDown(
    my: Node | IPublicTypeNodeData,
    target: IPublicTypeNodeSchema | Node | IPublicTypeNodeSchema[],
  ): boolean

  /**
   * refresh metadata
   */
  refreshMetadata(): void
}
