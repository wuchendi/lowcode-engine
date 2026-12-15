import { isReactComponent } from '@cdlab996/lowcode-shared/react'
import type { IPublicTypeCustomView } from '@cdlab996/lowcode-types'
import { isValidElement } from 'react'

export function isCustomView(obj: any): obj is IPublicTypeCustomView {
  if (!obj) {
    return false
  }
  return isValidElement(obj) || isReactComponent(obj)
}
