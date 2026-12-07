import { parseSchema } from '@cdlab996/lowcode-protocol'
import type { IPublicTypeRootSchema } from '@cdlab996/lowcode-types'
import { reactive, toRefs } from 'vue'

/** Reactive page state: the schema `state` with `initData` merged over it. */
export function useRootState(
  stateSchema: IPublicTypeRootSchema['state'],
  initData: Record<string, unknown>,
) {
  const states = (parseSchema(stateSchema) ?? {}) as Record<string, unknown>
  return toRefs(reactive({ ...states, ...initData }))
}

export type RootData = Record<string, unknown>
