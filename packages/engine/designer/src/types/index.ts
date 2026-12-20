import { isNodeSchema } from '@cdlab996/lowcode-protocol'
import { getNodeSchemaById, isFormEvent } from '@cdlab996/lowcode-utils'

export type NodeRemoveOptions = {
  suppressRemoveEvent?: boolean
}

export const utils = {
  isNodeSchema,
  isFormEvent,
  getNodeSchemaById,
}

export enum EDITOR_EVENT {
  NODE_CHILDREN_CHANGE = 'node.children.change',

  NODE_VISIBLE_CHANGE = 'node.visible.change',
}

export type Utils = typeof utils
