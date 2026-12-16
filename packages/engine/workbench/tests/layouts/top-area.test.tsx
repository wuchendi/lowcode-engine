import { createServices } from '@cdlab996/lowcode-engine-core'
import { act, useEffect, useState } from 'react'
import type { Root } from 'react-dom/client'
import { createRoot } from 'react-dom/client'
import { TopArea } from '../../src/layouts/top-area'
import { Workbench } from '../../src/workbench'

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean
}

let barWidth = 1000
let resize: () => void = () => {}
let mounts = 0

/** Lets the test trigger the resize of the top area bar */
class FakeResizeObserver {
  constructor(private callback: (entries: unknown[]) => void) {}
  observe(target: Element) {
    if (target.classList.contains('lc-top-area')) {
      resize = () => this.callback([])
    }
  }
  unobserve() {}
  disconnect() {}
}

function Action({ name, width }: { name: string; width: number }) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    mounts++
  }, [])
  return (
    <button
      type="button"
      className={`action-${name}`}
      data-width={width}
      onClick={() => setCount((c) => c + 1)}
    >
      {count}
    </button>
  )
}

describe('top area', () => {
  let container: HTMLDivElement
  let root: Root
  const originalRect = HTMLElement.prototype.getBoundingClientRect

  beforeEach(() => {
    globalThis.IS_REACT_ACT_ENVIRONMENT = true
    vi.stubGlobal('ResizeObserver', FakeResizeObserver)
    vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockImplementation(
      function (this: HTMLElement) {
        return this.classList.contains('lc-top-area') ? barWidth : 0
      },
    )
    HTMLElement.prototype.getBoundingClientRect = function () {
      const sized = this.querySelector<HTMLElement>('[data-width]')
      const width = this.classList.contains('lc-top-area-more')
        ? 32
        : Number(sized?.dataset.width ?? 0)
      return { width } as DOMRect
    }
    barWidth = 1000
    mounts = 0
    container = document.createElement('div')
    document.body.appendChild(container)
    root = createRoot(container)
  })

  afterEach(() => {
    act(() => root.unmount())
    container.remove()
    HTMLElement.prototype.getBoundingClientRect = originalRect
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  function setup() {
    const workbench = new Workbench(createServices())
    const add = (
      name: string,
      align: 'left' | 'center' | 'right',
      width: number,
      index = 0,
    ) =>
      workbench.add({
        type: 'widget',
        name,
        area: 'top',
        align,
        index,
        content: <Action name={name} width={width} />,
      })
    add('save', 'right', 100, 1)
    add('preview', 'right', 100, 2)
    add('logo', 'left', 100)
    add('locale', 'center', 100)
    act(() => root.render(<TopArea workbench={workbench} />))
  }

  const barOrder = () =>
    [
      ...container.querySelectorAll<HTMLElement>(
        '.lc-top-area > .lc-top-area-item',
      ),
    ].map((el) => el.dataset.name)

  it('orders the items left, center, right and keeps them all when they fit', () => {
    setup()
    expect(barOrder()).toEqual(['logo', 'locale', 'save', 'preview'])
    expect(container.querySelector('.lc-top-area-more')).toBeNull()
  })

  it('moves the trailing items into the overflow menu and keeps them usable', () => {
    setup()
    const preview = () =>
      document.querySelector('.action-preview') as HTMLButtonElement
    act(() => preview().click())

    // 3 items + 3 gaps (0 without CSS) + trigger 32 = 332
    barWidth = 340
    act(() => resize())
    expect(barOrder()).toEqual(['logo', 'locale', 'save'])
    const more = container.querySelector('.lc-top-area-more') as HTMLElement
    expect(more).not.toBeNull()

    act(() => more.click())
    const menu = document.querySelector('.lc-top-area-menu') as HTMLElement
    expect(menu.querySelector('.action-preview')).toBe(preview())
    act(() => preview().click())
    expect(preview().textContent).toBe('2')

    barWidth = 1000
    act(() => resize())
    expect(barOrder()).toEqual(['logo', 'locale', 'save', 'preview'])
    expect(container.querySelector('.lc-top-area-more')).toBeNull()
    expect(preview().textContent).toBe('2')
    expect(mounts).toBe(4)
  })
})
