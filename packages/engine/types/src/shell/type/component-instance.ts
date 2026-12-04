import type { Component as ReactComponent } from 'react'
/**
 * Component instance
 */
export type IPublicTypeComponentInstance =
  | Element
  | ReactComponent<any>
  | object
