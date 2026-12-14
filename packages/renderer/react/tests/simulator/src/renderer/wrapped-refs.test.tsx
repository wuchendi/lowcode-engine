import { cleanup, render } from '@testing-library/react'
import type { ReactNode, Ref } from 'react'
import { useImperativeHandle, useRef } from 'react'
import { host } from '../../../../src/simulator/host'
import rendererContainer, {
  DocumentInstance,
} from '../../../../src/simulator/renderer'

/**
 * antd's `useProxyImperativeHandle`. A browser's DOM methods refuse a proxy;
 * jsdom's read the brand through it, so it is hidden here.
 */
function wrap<T extends Element>(
  element: T,
  handle: Record<string, unknown> = { nativeElement: element },
): T {
  return new Proxy(element, {
    get(target, prop) {
      if (typeof prop === 'symbol' && prop.description === 'impl') {
        return undefined
      }
      return handle[prop as string] ?? Reflect.get(target, prop)
    },
  })
}

/** Gives its ref `handle(root)`, anew with every render, as antd does. */
function Wrapped({
  ref,
  handle,
  children,
}: {
  ref?: Ref<any>
  handle: (root: HTMLElement) => unknown
  children?: ReactNode
}) {
  const root = useRef<HTMLDivElement>(null)
  useImperativeHandle(ref, () => handle(root.current!))
  return (
    <div ref={root} className="root">
      {children}
    </div>
  )
}

const handles = {
  'a proxy': (root: HTMLElement) => wrap(root),
  'a proxy of a part': (root: HTMLElement) =>
    wrap(root.firstElementChild!, { nativeElement: root }),
  'a wrapped proxy': (root: HTMLElement) =>
    wrap(root, { nativeElement: wrap(root) }),
  'a plain handle': (root: HTMLElement) => ({
    nativeElement: root,
    focus() {},
  }),
}

let doc: DocumentInstance
let setInstance: ReturnType<typeof vi.spyOn>
let refs: Map<string, (ref: unknown) => void>

beforeEach(() => {
  doc = new DocumentInstance(rendererContainer, { id: 'doc' } as any)
  setInstance = vi.spyOn(host, 'setInstance')
  refs = new Map()
})

/** The ref the renderer gives a node's element on the canvas. */
function refOf(id: string) {
  let ref = refs.get(id)
  if (!ref) {
    let current: unknown = null
    ref = (instance: unknown) => {
      if (current) doc.design.onInstance(id, current, false)
      current = instance
      if (instance) doc.design.onInstance(id, instance, true)
    }
    refs.set(id, ref)
  }
  return ref
}

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

it('refuses the proxies like a browser', () => {
  const proxy = wrap(document.createElement('div'))
  expect(proxy.nodeType).toBe(Node.ELEMENT_NODE)
  expect(() => document.contains(proxy)).toThrow(/not of type 'Node'/)
  expect(() => proxy.getBoundingClientRect()).toThrow()
})

describe.each(Object.entries(handles))('%s', (_, handle) => {
  /** Renders the node as the renderer does. */
  const mount = (id = 'node', tick = 0) => (
    <Wrapped key="wrapped" handle={handle} ref={refOf(id)}>
      <span className="cell">{tick}</span>
    </Wrapped>
  )
  const rootOf = (container: HTMLElement) =>
    container.querySelector<HTMLElement>('.root')!

  it('is mounted as the element', () => {
    const { container } = render(mount())
    expect(doc.instancesMap.get('node')).toHaveLength(1)
    expect(doc.instancesMap.get('node')![0]).toBe(rootOf(container))
    const [docId, id, instances] = setInstance.mock.lastCall as any[]
    expect([docId, id]).toEqual(['doc', 'node'])
    expect(instances[0]).toBe(rootOf(container))
  })

  it('stays one instance as it updates', () => {
    const { container, rerender } = render(mount())
    rerender(mount('node', 1))
    rerender(mount('node', 2))
    expect(doc.instancesMap.get('node')).toHaveLength(1)
    expect(doc.instancesMap.get('node')![0]).toBe(rootOf(container))
  })

  it('leaves the map with its element', () => {
    render(mount()).unmount()
    expect(doc.instancesMap.has('node')).toBe(false)
    expect(setInstance).toHaveBeenLastCalledWith('doc', 'node', null)
  })

  it('makes room for the element mounted after it', () => {
    render(mount()).unmount()
    const { container } = render(mount())
    expect(doc.instancesMap.get('node')).toHaveLength(1)
    expect(doc.instancesMap.get('node')![0]).toBe(rootOf(container))
  })

  it('moves to the node which reuses the element', () => {
    const { container, rerender } = render(mount('a'))
    rerender(mount('b'))
    expect(doc.instancesMap.has('a')).toBe(false)
    expect(doc.instancesMap.get('b')![0]).toBe(rootOf(container))
  })

  it('is found, measured and traced back', () => {
    const { container } = render(mount())
    const root = rootOf(container)
    const rect = new DOMRect(1, 2, 3, 4)
    vi.spyOn(root, 'getBoundingClientRect').mockReturnValue(rect)
    const [instance] = doc.instancesMap.get('node')!
    const elements = rendererContainer.findDOMNodes(instance)!
    expect(elements).toHaveLength(1)
    expect(elements[0]).toBe(root)
    expect(rendererContainer.getClientRects(elements[0])).toEqual([rect])
    for (const from of [instance, root, root.querySelector('.cell')!]) {
      const found = rendererContainer.getClosestNodeInstance(from as any)!
      expect(found).toMatchObject({ docId: 'doc', nodeId: 'node' })
      expect(found.instance).toBe(root)
    }
    expect(
      rendererContainer.getClosestNodeInstance(instance, 'other'),
    ).toBeNull()
  })
})

it('takes an element of another window', () => {
  const frame = document.body.appendChild(document.createElement('iframe'))
  const element = frame.contentDocument!.createElement('div')
  expect(element instanceof Element).toBe(false)
  doc.design.onInstance('node', wrap(element), true)
  expect(doc.instancesMap.get('node')![0]).toBe(element)
  frame.remove()
})

describe('other refs are mounted as they are', () => {
  it.each([
    ['an element', document.createElement('div')],
    ['a handle', { focus() {} }],
    ['a handle without its element yet', { nativeElement: null }],
    ['a handle of something else', { nativeElement: { focus() {} } }],
  ])('%s', (_, ref: any) => {
    doc.design.onInstance('node', ref, true)
    doc.design.onInstance('node', ref, true)
    expect(doc.instancesMap.get('node')).toHaveLength(1)
    expect(doc.instancesMap.get('node')![0]).toBe(ref)
  })

  it('leaving the map as they unmount', () => {
    const ref = { focus() {} }
    doc.design.onInstance('node', ref, true)
    doc.design.onInstance('node', ref, false)
    expect(doc.instancesMap.has('node')).toBe(false)
  })
})
