import type { DocumentNode, LocateEvent } from '../model'

// eslint-disable-next-line no-shadow
export enum LocationDetailType {
  Children = 'Children',
  Prop = 'Prop',
}

export type Rect = DOMRect & {
  elements?: Array<Element | Text>
  computed?: boolean
}

export interface LocationChildrenDetail {
  type: LocationDetailType.Children
  index?: number | null

  /**
   * Whether the location is valid
   */
  valid?: boolean
  edge?: DOMRect
  near?: {
    node: DocumentNode
    pos: 'before' | 'after' | 'replace'
    rect?: Rect
    align?: 'V' | 'H'
  }
  focus?: { type: 'slots' } | { type: 'node'; node: DocumentNode }
}

export interface LocationPropDetail {
  // cover mode: highlight domNode, falling back to container when domNode is empty
  type: LocationDetailType.Prop
  name: string
  domNode?: HTMLElement
}

export type LocationDetail =
  | LocationChildrenDetail
  | LocationPropDetail
  | { [key: string]: any; type: string }

export interface LocationData<Node = DocumentNode> {
  target: Node // shadowNode | ConditionFlow | ElementNode | RootNode
  detail: LocationDetail
  source: string
  event: LocateEvent
}
