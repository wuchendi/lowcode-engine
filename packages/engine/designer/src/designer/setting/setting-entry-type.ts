import type {
  IPublicApiSetters,
  IPublicModelEditor,
} from '@cdlab996/lowcode-types'
import type { INode } from '../../document'
import type { IDesigner } from '../designer'
import type { ISettingField } from './setting-field'

export interface ISettingEntry {
  readonly designer: IDesigner | undefined

  readonly id: string

  /**
   * Nodes of the same type
   */
  readonly isSameComponent: boolean

  /**
   * Single
   */
  readonly isSingle: boolean

  /**
   * Multiple
   */
  readonly isMultiple: boolean

  /**
   * Editor reference
   */
  readonly editor: IPublicModelEditor

  readonly setters: IPublicApiSetters

  /**
   * Get a child item
   */
  get: (propName: string | number) => ISettingField | null

  readonly nodes: INode[]

  // @todo add the node definition
  /**
   * Get the first node
   */
  getNode: () => any
}
