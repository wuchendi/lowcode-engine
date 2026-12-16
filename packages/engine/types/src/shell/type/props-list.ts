import type { CompositeValue } from './'

export type PropsList = Array<{
  spread?: boolean
  name?: string
  value: CompositeValue
}>
