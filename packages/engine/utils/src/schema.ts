import type { IPublicTypeNodeSchema } from '@cdlab996/lowcode-types'
import { isJSSlot } from './check-types'
import { isPlainObject } from './is-plain-object'

export function getNodeSchemaById(
  schema: IPublicTypeNodeSchema,
  nodeId: string,
): IPublicTypeNodeSchema | undefined {
  let found: IPublicTypeNodeSchema | undefined
  if (schema.id === nodeId) {
    return schema
  }
  const { children, props } = schema
  // 查找 children
  if (Array.isArray(children)) {
    for (const child of children) {
      found = getNodeSchemaById(child as IPublicTypeNodeSchema, nodeId)
      if (found) return found
    }
  }
  if (isPlainObject(props)) {
    // 查找 props，主要是 slot 类型
    found = getNodeSchemaFromPropsById(props, nodeId)
    if (found) return found
  }
}

function getNodeSchemaFromPropsById(
  props: any,
  nodeId: string,
): IPublicTypeNodeSchema | undefined {
  let found: IPublicTypeNodeSchema | undefined
  for (const [_key, value] of Object.entries(props)) {
    if (isJSSlot(value)) {
      // value 是数组类型 { type: 'JSSlot', value: IPublicTypeNodeSchema[] }
      if (Array.isArray(value.value)) {
        for (const child of value.value) {
          found = getNodeSchemaById(child as IPublicTypeNodeSchema, nodeId)
          if (found) return found
        }
      }
      // value 是对象类型 { type: 'JSSlot', value: IPublicTypeNodeSchema }
      found = getNodeSchemaById(value.value as IPublicTypeNodeSchema, nodeId)
      if (found) return found
    } else if (isPlainObject(value)) {
      found = getNodeSchemaFromPropsById(value, nodeId)
      if (found) return found
    }
  }
}
