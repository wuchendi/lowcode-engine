import type { NodeData } from './node-data'
import type { NodeSchema } from './node-schema'

/**
 * Slot schema
 */
export interface SlotSchema extends NodeSchema {
  componentName: 'Slot'
  name?: string
  title?: string
  params?: string[]
  props?: {
    slotTitle?: string
    slotName?: string
    slotParams?: string[]
  }
  children?: NodeData[] | NodeData
}
