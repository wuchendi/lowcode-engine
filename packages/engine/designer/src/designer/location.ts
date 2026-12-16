import type {
  LocateEvent,
  LocationData,
  LocationDetail,
  DropLocation as PublicDropLocation,
  Rect,
} from '@cdlab996/lowcode-types'
import type { IDocumentModel, INode } from '../document'
import type { ILocateEvent } from './dragon'

export interface Point {
  clientX: number
  clientY: number
}

export interface CanvasPoint {
  canvasX: number
  canvasY: number
}

export type Rects = DOMRect[] & {
  elements: Array<Element | Text>
}

export function isRowContainer(container: Element | Text, win?: Window) {
  if (isText(container)) {
    return true
  }
  const style = (win || getWindow(container)).getComputedStyle(container)
  const display = style.getPropertyValue('display')
  if (/flex$/.test(display)) {
    const direction = style.getPropertyValue('flex-direction') || 'row'
    if (direction === 'row' || direction === 'row-reverse') {
      return true
    }
  }
  if (/grid$/.test(display)) {
    return true
  }
  return false
}

export function isChildInline(child: Element | Text, win?: Window) {
  if (isText(child)) {
    return true
  }
  const style = (win || getWindow(child)).getComputedStyle(child)
  return (
    /^inline/.test(style.getPropertyValue('display')) ||
    /^(left|right)$/.test(style.getPropertyValue('float'))
  )
}

export function getRectTarget(rect: Rect | null) {
  if (!rect || rect.computed) {
    return null
  }
  const els = rect.elements
  return els && els.length > 0 ? els[0]! : null
}

export function isVerticalContainer(rect: Rect | null) {
  const el = getRectTarget(rect)
  if (!el) {
    return false
  }
  return isRowContainer(el)
}

export function isVertical(rect: Rect | null) {
  const el = getRectTarget(rect)
  if (!el) {
    return false
  }
  return (
    isChildInline(el) ||
    (el.parentElement ? isRowContainer(el.parentElement) : false)
  )
}

function isText(elem: any): elem is Text {
  return elem.nodeType === Node.TEXT_NODE
}

function isDocument(elem: any): elem is Document {
  return elem.nodeType === Node.DOCUMENT_NODE
}

export function getWindow(elem: Element | Document): Window {
  return (isDocument(elem) ? elem : elem.ownerDocument!).defaultView!
}
export interface IDropLocation
  extends Omit<PublicDropLocation, 'target' | 'clone'> {
  readonly source: string

  get target(): INode

  get document(): IDocumentModel | null

  clone(event: LocateEvent): IDropLocation
}

export class DropLocation implements IDropLocation {
  readonly target: INode

  readonly detail: LocationDetail

  readonly event: ILocateEvent

  readonly source: string

  get document(): IDocumentModel | null {
    return this.target.document
  }

  constructor({ target, detail, source, event }: LocationData<INode>) {
    this.target = target
    this.detail = detail
    this.source = source
    this.event = event as ILocateEvent
  }

  clone(event: ILocateEvent): IDropLocation {
    return new DropLocation({
      target: this.target,
      detail: this.detail,
      source: this.source,
      event,
    })
  }
}
