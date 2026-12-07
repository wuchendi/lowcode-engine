import { parseSchema } from '@cdlab996/lowcode-protocol'
import type { IPublicTypeRootSchema } from '@cdlab996/lowcode-types'
import type { RuntimeScope } from '../scope'

export function useRootMethods(
  methodsSchema: IPublicTypeRootSchema['methods'],
  scope: RuntimeScope,
) {
  // Handle methods
  const methods = parseSchema(methodsSchema, scope) ?? {}
  Object.assign(scope, methods)
}
