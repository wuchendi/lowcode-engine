import type { IPublicTypeJSExpression } from '@cdlab996/lowcode-types'
import { isObject } from '../is-object'

/**
 * To avoid treating { type: 'JSExpression', extType: 'function' } as an expression, the following logic is added.
 *
 * How the engine represents functions:
 *  open-source version: { type: 'JSFunction', source: '', value: '' }
 *  internal version: { type: 'JSExpression', source: '', value: '', extType: 'function' }
 *  They are equivalent, but the open-source react-renderer only understands the first and the internal one only the second (including Java code and RE).
 * @param data
 * @returns
 */
export function isJSExpression(data: any): data is IPublicTypeJSExpression {
  if (!isObject(data)) {
    return false
  }
  return data.type === 'JSExpression' && data.extType !== 'function'
}
