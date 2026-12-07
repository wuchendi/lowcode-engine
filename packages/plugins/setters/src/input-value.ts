import type { IPublicModelSettingField } from '@cdlab996/lowcode-types'
import { useState } from 'react'

/**
 * What an input shows. A default is its text until the user empties it, then a
 * hint: as the text it would come back at once.
 */
export function useInputValue<T>(
  field: IPublicModelSettingField | undefined,
  value: T | undefined,
) {
  const [emptied, setEmptied] = useState(false)
  const isDefault = !!field && field.getValue() === undefined
  return emptied && isDefault
    ? { hint: value == null ? undefined : String(value), setEmptied }
    : { value, setEmptied }
}
