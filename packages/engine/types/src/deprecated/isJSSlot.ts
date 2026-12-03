import type { IPublicTypeJSSlot } from '../shell/type/value-type'

/**
 * @deprecated use same function from '@cdlab996/lowcode-utils' instead
 */
export function isJSSlot(data: any): data is IPublicTypeJSSlot {
  return data && data.type === 'JSSlot'
}
