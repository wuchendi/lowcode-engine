import '../fixtures/window'
import Viewport from '../../src/builtin-simulator/viewport'
import { getMockElement } from '../utils'

class MockResizeObserver {
  static instances: MockResizeObserver[] = []
  observed: Element[] = []
  disconnected = false

  constructor(private callback: ResizeObserverCallback) {
    MockResizeObserver.instances.push(this)
  }

  observe(target: Element) {
    this.observed.push(target)
  }

  unobserve() {}

  disconnect() {
    this.disconnected = true
  }

  trigger() {
    this.callback([], this as unknown as ResizeObserver)
  }
}

describe('Viewport re-layout on resize', () => {
  beforeEach(() => {
    MockResizeObserver.instances = []
    vi.stubGlobal('ResizeObserver', MockResizeObserver)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('updates its size when its element resizes', () => {
    const elem = getMockElement('div', { width: 500, height: 400 })
    const viewport = new Viewport()
    viewport.mount(elem)
    expect(viewport.width).toBe(500)

    const [observer] = MockResizeObserver.instances
    expect(observer.observed).toEqual([elem])

    elem.setWidth(320)
    observer.trigger()
    expect(viewport.width).toBe(320)
  })

  it('stops observing the previous element when mounted on another one', () => {
    const viewport = new Viewport()
    viewport.mount(getMockElement('div', { width: 500 }))
    const next = getMockElement('div', { width: 600 })
    viewport.mount(next)

    const [first, second] = MockResizeObserver.instances
    expect(first.disconnected).toBe(true)
    expect(second.observed).toEqual([next])
    expect(viewport.width).toBe(600)
  })
})
