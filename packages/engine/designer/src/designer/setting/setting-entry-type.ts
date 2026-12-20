import type { Setters } from '@cdlab996/lowcode-types'
import type { INode } from '../../document'
import type { Designer } from '../designer'
import type { SettingField } from './setting-field'

export interface ISettingEntry {
  readonly designer: Designer | undefined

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

  readonly setters: Setters

  /**
   * Get a child item
   */
  get: (propName: string | number) => SettingField | null

  readonly nodes: INode[]

  // @todo add the node definition
  /**
   * Get the first node
   */
  getNode: () => any
}
