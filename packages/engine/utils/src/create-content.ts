import { isReactComponent } from '@cdlab996/lowcode-shared/react'
import type { ComponentType, ReactNode } from 'react'
import { cloneElement, createElement, isValidElement } from 'react'

export function createContent(
  content: ReactNode | ComponentType<any>,
  props?: Record<string, unknown>,
): ReactNode {
  if (isValidElement(content)) {
    return props ? cloneElement(content, props) : content
  }
  if (isReactComponent(content)) {
    return createElement(content, props)
  }

  return content
}
