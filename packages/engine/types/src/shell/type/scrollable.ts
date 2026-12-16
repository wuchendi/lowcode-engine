import type { ScrollTarget } from '../model'

export interface Scrollable {
  scrollTarget?: ScrollTarget | Element
  bounds?: DOMRect | null
  scale?: number
}
