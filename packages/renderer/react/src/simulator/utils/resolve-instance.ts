import { isElement } from '@cdlab996/lowcode-protocol'

/**
 * What a ref stands for on the canvas: the DOM element it exposes as its
 * `nativeElement`, else the ref itself.
 *
 * Such a ref is a handle (`{ nativeElement, focus }`) or a proxy of an
 * element. The proxy passes for an element (its `nodeType` is the element's),
 * but DOM methods throw when called on it or with it.
 */
export function resolveInstance(ref: any): any {
  const element = ref.nativeElement
  // The element of a proxied element may be a proxy as well
  return isElement(element) && element !== ref ? resolveInstance(element) : ref
}
