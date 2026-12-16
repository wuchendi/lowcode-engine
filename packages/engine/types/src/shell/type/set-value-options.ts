import type { PropValueChangedType } from '../enum'

export interface SetValueOptions {
  disableMutator?: boolean
  type?: PropValueChangedType
  fromSetHotValue?: boolean
}
