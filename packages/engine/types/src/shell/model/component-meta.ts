import type { ReactElement } from 'react'
import type {
  Advanced,
  ComponentAction,
  FieldConfig,
  I18nData,
  IconType,
  NodeData,
  NodeSchema,
  NpmInfo,
  TransformedComponentMetadata,
} from '../type'
import type { DocumentNode } from './node'

export interface ComponentMeta<Node = DocumentNode> {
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
  get configure(): FieldConfig[]

  /**
   * title for this component
   */
  get title(): string | I18nData | ReactElement

  /**
   * icon config for this component
   */
  get icon(): IconType

  /**
   * npm informations
   */
  get npm(): NpmInfo

  /**
   * available actions
   */
  get availableActions(): ComponentAction[]

  /**
   * configure.advanced
   * @since v1.1.0
   */
  get advanced(): Advanced

  /**
   * get component metadata
   */
  getMetadata(): TransformedComponentMetadata

  /**
   * check if the current node could be placed in parent node
   * @param my current node
   * @param parent parent node
   */
  checkNestingUp(my: Node | NodeData, parent: any): boolean

  /**
   * check if the target node(s) could be placed in current node
   * @param my current node
   * @param parent parent node
   */
  checkNestingDown(
    my: Node | NodeData,
    target: NodeSchema | Node | NodeSchema[],
  ): boolean

  /**
   * refresh metadata
   */
  refreshMetadata(): void
}
