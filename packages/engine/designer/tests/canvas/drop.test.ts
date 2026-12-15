import '../fixtures/window'
import { createServices } from '@cdlab996/lowcode-engine-core'
import { IPublicEnumDragObjectType } from '@cdlab996/lowcode-types'
import { shellModelFactory } from '../../../engine/src/shell-model-factory'
import { CanvasController } from '../../src/canvas/controller'
import { Designer } from '../../src/designer/designer'
import type { DocumentModel } from '../../src/document/document-model'
import { getMockRenderer } from '../utils'

/** Left, top, width, height. */
type Box = [number, number, number, number]

const el = (id: string, box: Box, style = '', children: Element[] = []) => {
  const element = document.createElement('div')
  element.dataset.id = id
  element.style.cssText = style
  element.append(...children)
  element.getBoundingClientRect = () => new DOMRect(...box)
  return element
}

const node = (id: string, componentName: string, children: any[] = []) => ({
  id,
  componentName,
  children,
})

describe('where a drop on the canvas goes', () => {
  let designer: Designer
  let doc: DocumentModel
  let host: CanvasController
  let canvas: Element

  beforeEach(() => {
    designer = new Designer({ services: createServices(), shellModelFactory })
    designer.createComponentMeta({
      componentName: 'Page',
      configure: { component: { isContainer: true } },
    } as any)
    designer.createComponentMeta({
      componentName: 'Box',
      configure: { component: { isContainer: true } },
    } as any)
    designer.createComponentMeta({
      componentName: 'Text',
      title: 'Text',
    } as any)
    designer.createComponentMeta({
      componentName: 'Fixed',
      configure: { advanced: { callbacks: { onMoveHook: () => false } } },
    } as any)
    designer.createComponentMeta({
      componentName: 'Keeper',
      configure: {
        component: { isContainer: true },
        advanced: { callbacks: { onChildMoveHook: () => false } },
      },
    } as any)
    host = new CanvasController(designer.project, designer)
    host.mountViewport(el('viewport', [0, 0, 400, 400]))
  })

  afterEach(() => {
    host.dispose()
    designer.dispose()
  })

  /** Shows `children` in a page of 400 x 400. */
  function show(children: any[], elements: Element[], style = '') {
    doc = designer.project.createDocument(node('page', 'Page', children) as any)
    doc.open()
    canvas = el('page', [0, 0, 400, 400], style, elements)
    document.body.replaceChildren(canvas)
    const renderer = getMockRenderer({
      findDOMNodes: (instance) => [instance as Element],
      getClientRects: (element) => [
        (element as Element).getBoundingClientRect(),
      ],
      getClosestNodeInstance: (from, id) => {
        const found = (from as Element).closest<HTMLElement>(
          id ? `[data-id="${id}"]` : '[data-id]',
        )
        return found
          ? { docId: doc.id, nodeId: found.dataset.id!, instance: found }
          : null
      },
    })
    ;(host as any)._frame.value = { renderer, release() {} }
    for (const element of [
      canvas,
      ...canvas.querySelectorAll<HTMLElement>('[data-id]'),
    ] as HTMLElement[]) {
      const { id } = element.dataset
      const all = document.querySelectorAll(`[data-id="${id}"]`)
      host.instances.set(doc.id, id!, [...all])
    }
  }

  const at = (canvasX: number, canvasY: number, target?: string) => ({
    type: 'LocateEvent',
    canvasX,
    canvasY,
    globalX: canvasX,
    globalY: canvasY,
    target: target ? document.querySelector(`[data-id="${target}"]`) : null,
  })

  /** Where a new Text dropped at the point goes. */
  function drop(
    x: number,
    y: number,
    target?: string,
    dragObject: any = {
      type: IPublicEnumDragObjectType.NodeData,
      data: { componentName: 'Text' },
    },
  ) {
    const location = host.locate({ ...at(x, y, target), dragObject } as any)
    if (!location) return location
    const { index, near } = location.detail as any
    return {
      target: location.target.id,
      index,
      ...(near && { near: near.node.id, pos: near.pos, align: near.align }),
      ...(near?.rect && {
        rect: [near.rect.x, near.rect.y, near.rect.width, near.rect.height],
      }),
    }
  }
  const move = (...ids: string[]) => ({
    type: IPublicEnumDragObjectType.Node,
    nodes: ids.map((id) => doc.getNode(id)),
  })

  it('goes before or after the nearest child of a column', () => {
    show(
      [node('a', 'Text'), node('b', 'Text')],
      [el('a', [0, 0, 400, 100]), el('b', [0, 100, 400, 100])],
    )
    expect(drop(200, 20, 'a')).toEqual({
      target: 'page',
      index: 0,
      near: 'a',
      pos: 'before',
      align: 'H',
    })
    expect(drop(200, 80, 'a')).toMatchObject({
      index: 1,
      near: 'a',
      pos: 'after',
    })
    expect(drop(200, 180, 'b')).toMatchObject({
      index: 2,
      near: 'b',
      pos: 'after',
    })
  })

  it('goes to the side of the nearest child of a row', () => {
    show(
      [node('a', 'Text'), node('b', 'Text')],
      [el('a', [0, 0, 100, 100]), el('b', [100, 0, 100, 100])],
      'display: flex',
    )
    expect(drop(110, 50, 'b')).toEqual({
      target: 'page',
      index: 1,
      near: 'b',
      pos: 'before',
      align: 'V',
    })
    // Beyond the children: no edge of the container in a row
    expect(drop(390, 50, 'page')).toEqual({
      target: 'page',
      index: 2,
      near: 'b',
      pos: 'after',
      align: 'V',
    })
  })

  it('goes to the side of an inline child', () => {
    show(
      [node('a', 'Text')],
      [el('a', [0, 0, 100, 20], 'display: inline-block')],
    )
    expect(drop(90, 10, 'a')).toMatchObject({
      index: 1,
      pos: 'after',
      align: 'V',
    })
  })

  it('goes to an edge of the container which is nearer than a child', () => {
    show(
      [node('a', 'Text'), node('b', 'Text')],
      [el('a', [0, 100, 400, 50]), el('b', [0, 150, 400, 50])],
    )
    // The line spans the children
    expect(drop(200, 390, 'page')).toEqual({
      target: 'page',
      index: 2,
      near: 'b',
      pos: 'after',
      align: 'H',
      rect: [0, 100, 400, 100],
    })
    expect(drop(200, 10, 'page')).toEqual({
      target: 'page',
      index: 0,
      near: 'a',
      pos: 'before',
      align: 'H',
      rect: [0, 100, 400, 100],
    })
  })

  it('goes into an empty container', () => {
    show(
      [node('box', 'Box'), node('b', 'Text')],
      [el('box', [0, 0, 400, 100]), el('b', [0, 100, 400, 100])],
    )
    expect(drop(200, 50, 'box')).toEqual({ target: 'box', index: 0 })
  })

  it('skips children without a shown instance', () => {
    show(
      [node('hidden', 'Text'), node('a', 'Text')],
      [el('a', [0, 0, 400, 100])],
    )
    expect(drop(200, 80, 'a')).toMatchObject({ index: 2, near: 'a' })
  })

  it('goes into the nested container below the pointer', () => {
    show(
      [node('outer', 'Box', [node('inner', 'Box', [node('a', 'Text')])])],
      [
        el('outer', [0, 0, 400, 300], '', [
          el('inner', [50, 50, 300, 200], '', [el('a', [50, 50, 300, 50])]),
        ]),
      ],
    )
    expect(drop(200, 90, 'a')).toMatchObject({ target: 'inner', index: 1 })
    expect(drop(20, 20, 'outer')).toMatchObject({ target: 'outer' })
  })

  it('goes next to the children of the instance below the pointer', () => {
    show(
      [node('row', 'Box', [node('a', 'Text')])],
      [
        el('row', [0, 0, 400, 100], '', [el('a', [0, 0, 400, 40])]),
        el('row', [0, 100, 400, 100], '', [el('a', [0, 100, 400, 40])]),
      ],
    )
    const second = document.querySelectorAll('[data-id="a"]')[1]
    const location = host.locate({
      ...at(200, 130),
      target: second,
      dragObject: {
        type: IPublicEnumDragObjectType.NodeData,
        data: { componentName: 'Text' },
      },
    } as any)!
    expect(location.target.id).toBe('row')
    expect((location.detail as any).edge.y).toBe(100)
    expect((location.detail as any).near.pos).toBe('after')
  })

  it('goes out of the dragged node', () => {
    show(
      [node('outer', 'Box', [node('inner', 'Box')])],
      [el('outer', [0, 0, 400, 300], '', [el('inner', [50, 50, 300, 200])])],
    )
    expect(drop(200, 100, 'inner', move('inner'))).toMatchObject({
      target: 'outer',
      near: 'inner',
    })
  })

  it('goes nowhere below a locked node', () => {
    show(
      [node('box', 'Box', [node('a', 'Text')])],
      [el('box', [0, 0, 400, 100], '', [el('a', [0, 0, 400, 50])])],
    )
    doc.getNode('box')!.lock()
    expect(drop(200, 20, 'a')).toBeNull()
  })

  it('moves only the nodes whose hooks allow it', () => {
    show(
      [
        node('fixed', 'Fixed'),
        node('keeper', 'Keeper', [node('kept', 'Text')]),
        node('a', 'Text'),
      ],
      [
        el('fixed', [0, 0, 400, 100]),
        el('keeper', [0, 100, 400, 100], '', [el('kept', [0, 100, 400, 50])]),
        el('a', [0, 200, 400, 100]),
      ],
    )
    expect(drop(200, 250, 'a', move('fixed'))).toBeUndefined()
    expect(drop(200, 250, 'a', move('kept'))).toBeUndefined()
    expect(drop(200, 20, 'fixed', move('a'))).toMatchObject({ index: 0 })
    expect(drop(200, 20, 'fixed', move('fixed', 'a'))).toMatchObject({
      index: 0,
    })
  })

  it('leaves objects that are no nodes alone', () => {
    show([node('a', 'Text')], [el('a', [0, 0, 400, 100])])
    expect(drop(200, 20, 'a', { type: 'custom', data: {} })).toBeNull()
  })
})
