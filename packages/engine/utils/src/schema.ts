import { isJSSlot } from '@cdlab996/lowcode-protocol'
import type { NodeSchema } from '@cdlab996/lowcode-types'
import { isPlainObject } from './is-plain-object'

export function getNodeSchemaById(
  schema: NodeSchema,
  nodeId: string,
): NodeSchema | undefined {
  let found: NodeSchema | undefined
  if (schema.id === nodeId) {
    return schema
  }
  const { children, props } = schema
  // Find children
  if (Array.isArray(children)) {
    for (const child of children) {
      found = getNodeSchemaById(child as NodeSchema, nodeId)
      if (found) return found
    }
  }
  if (isPlainObject(props)) {
    // Find props, mainly the slot type
    found = getNodeSchemaFromPropsById(props, nodeId)
    if (found) return found
  }
}

function getNodeSchemaFromPropsById(
  props: any,
  nodeId: string,
): NodeSchema | undefined {
  let found: NodeSchema | undefined
  for (const [_key, value] of Object.entries(props)) {
    if (isJSSlot(value)) {
      // value is an array { type: 'JSSlot', value: NodeSchema[] }
      if (Array.isArray(value.value)) {
        for (const child of value.value) {
          found = getNodeSchemaById(child as NodeSchema, nodeId)
          if (found) return found
        }
      }
      // value is an object { type: 'JSSlot', value: NodeSchema }
      found = getNodeSchemaById(value.value as NodeSchema, nodeId)
      if (found) return found
    } else if (isPlainObject(value)) {
      found = getNodeSchemaFromPropsById(value, nodeId)
      if (found) return found
    }
  }
}
