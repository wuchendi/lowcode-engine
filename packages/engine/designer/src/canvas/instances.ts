import { isElement } from '@cdlab996/lowcode-protocol'
import type { CanvasRenderer } from '@cdlab996/lowcode-shared/canvas'
import type {
  IPublicTypeComponentInstance,
  IPublicTypeNodeInstance,
  IPublicTypeRect,
} from '@cdlab996/lowcode-types'
import { shallowReactive } from '@vue/reactivity'
import type { INode } from '../document'
import type { IProject } from '../project'

type Instance = IPublicTypeComponentInstance

/** The instances the canvas shows of the nodes, and where they are. */
export class CanvasInstances {
  /** By document and node */
  private readonly map = shallowReactive(
    new Map<string, Map<string, Instance[]>>(),
  )

  constructor(
    private readonly project: IProject,
    private readonly renderer: () => CanvasRenderer | undefined,
  ) {}

  set(docId: string, nodeId: string, instances: Instance[] | null) {
    let nodes = this.map.get(docId)
    if (!nodes) {
      nodes = shallowReactive(new Map())
      this.map.set(docId, nodes)
    }
    if (instances) nodes.set(nodeId, instances.slice())
    else nodes.delete(nodeId)
  }

  clear() {
    this.map.clear()
  }

  /** The instances of a node; with a `context`, those within it. */
  of(node: INode, context?: IPublicTypeNodeInstance): Instance[] | null {
    const docId = node.document?.id
    const instances = (docId && this.map.get(docId)?.get(node.id)) || null
    if (!instances || !context) return instances
    return instances.filter(
      (instance) =>
        this.closest(instance, context.nodeId)?.instance === context.instance,
    )
  }

  /** The nearest node instance from `from` up: any, or one of `nodeId`. */
  closest(
    from: Instance | null,
    nodeId?: string,
  ): IPublicTypeNodeInstance<Instance> | null {
    if (!from) return null
    return (this.renderer()?.getClosestNodeInstance(from, nodeId) ??
      null) as IPublicTypeNodeInstance<Instance> | null
  }

  /** The node instance an element of the canvas belongs to. */
  at(
    element: Element | null | undefined,
  ): IPublicTypeNodeInstance<Instance, INode> | null {
    const found = element && this.closest(element)
    if (!found) return null
    const document = this.project.getDocument(found.docId)
    return { ...found, node: document?.getNode(found.nodeId) ?? null }
  }

  /** The DOM nodes of an instance, or the one `selector` finds in them. */
  domNodes(
    instance: Instance | null,
    selector?: string,
  ): Array<Element | Text> | null {
    const nodes = instance && this.renderer()?.findDOMNodes(instance)
    if (!nodes || !selector) return nodes ?? null
    const element = matching(nodes.filter(isElement), selector)
    return element && [element]
  }

  /** The rect around an instance, `null` when it shows nothing. */
  rect(instance: Instance | null, selector?: string): IPublicTypeRect | null {
    const elements = this.domNodes(instance, selector)
    const renderer = this.renderer()
    if (!elements || !renderer) return null
    const rects = elements
      .flatMap((element) => renderer.getClientRects(element))
      .filter(({ width, height }) => width !== 0 || height !== 0)
    if (rects.length === 0) return null

    const left = Math.min(...rects.map((rect) => rect.left))
    const top = Math.min(...rects.map((rect) => rect.top))
    const right = Math.max(...rects.map((rect) => rect.right))
    const bottom = Math.max(...rects.map((rect) => rect.bottom))
    const result: IPublicTypeRect = new DOMRect(
      left,
      top,
      right - left,
      bottom - top,
    )
    result.elements = elements
    // Of one rect it is the box of an element, else computed
    const { left: x, top: y, right: r, bottom: b } = rects[rects.length - 1]
    result.computed = left < x || top < y || right > r || bottom > b
    return result
  }

  /** The rect around the first instance of a node. */
  nodeRect(node: INode): IPublicTypeRect | null {
    const instance = this.of(node)?.[0]
    return instance
      ? this.rect(instance, node.componentMeta.rootSelector)
      : null
  }
}

function matching(elements: Element[], selector: string): Element | null {
  return (
    elements.find((element) => element.matches(selector)) ??
    elements
      .map((element) => element.querySelector(selector))
      .find((element) => element !== null) ??
    null
  )
}
