import { DesignerToken } from '@cdlab996/lowcode-designer'
import { createServices } from '@cdlab996/lowcode-engine-core'
import { nextTick } from '@cdlab996/lowcode-shared'
import { act, useEffect, useState } from 'react'
import type { Root } from 'react-dom/client'
import { createRoot } from 'react-dom/client'
import type { Panel } from '../../src/items'
import { LeftFloatPane } from '../../src/layouts/left-float-pane'
import { LeftPinnedPane } from '../../src/layouts/left-pinned-pane'
import { Workbench } from '../../src/workbench'

/** Applies a change and lets the queued renders run. */
async function change(fn: () => unknown) {
  await act(async () => {
    fn()
    await nextTick()
  })
}

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean
}

let mounts = 0

function Counter() {
  const [count, setCount] = useState(0)
  useEffect(() => {
    mounts++
  }, [])
  return (
    <button
      type="button"
      className="counter"
      onClick={() => setCount((c) => c + 1)}
    >
      {count}
    </button>
  )
}

describe('left float and fixed panes', () => {
  let container: HTMLDivElement
  let root: Root

  beforeEach(() => {
    globalThis.IS_REACT_ACT_ENVIRONMENT = true
    mounts = 0
    container = document.createElement('div')
    document.body.appendChild(container)
    root = createRoot(container)
  })

  afterEach(() => {
    act(() => root.unmount())
    container.remove()
    localStorage.clear()
  })

  it('keeps the panel content mounted when it is pinned and unpinned', async () => {
    const workbench = new Workbench(createServices())
    const panel = workbench.add({
      type: 'panel',
      name: 'counterPanel',
      area: 'left',
      title: 'Counter',
      content: Counter,
    }) as Panel

    await change(() => {
      root.render(
        <>
          <LeftFloatPane workbench={workbench} />
          <LeftPinnedPane workbench={workbench} />
        </>,
      )
    })
    await change(() => panel.show())

    const counter = () => container.querySelector('.counter') as HTMLElement
    await change(() => counter().click())
    await change(() => counter().click())
    expect(counter().textContent).toBe('2')
    expect(mounts).toBe(1)

    await change(() => panel.togglePinned())
    expect(panel.pinned).toBe(true)
    expect(container.querySelector('.lc-left-fixed-pane .counter')).toBe(
      counter(),
    )

    await change(() => panel.togglePinned())
    expect(panel.pinned).toBe(false)
    expect(container.querySelector('.lc-left-float-pane .counter')).toBe(
      counter(),
    )

    expect(mounts).toBe(1)
    expect(counter().textContent).toBe('2')
  })

  it('closes on a click in the rest of a workbench, not in a popup', async () => {
    const engines = [0, 1].map(() => {
      const services = createServices()
      services.provide(
        DesignerToken,
        () => ({ project: { simulator: null } }) as never,
      )
      const workbench = new Workbench(services)
      workbench.focusTracker.mount(window)
      const panel = workbench.add({
        type: 'panel',
        name: 'panel',
        area: 'left',
        title: 'Panel',
        content: () => null,
      }) as Panel
      return { workbench, panel }
    })
    await change(() =>
      root.render(
        engines.map(({ workbench }, i) => (
          <div key={i} className="lc-workbench">
            <div className="lc-top-area" />
            <div className="lc-workbench-body">
              <LeftFloatPane workbench={workbench} />
              <div className="lc-main-area" />
              <div className="lc-right-area" />
            </div>
          </div>
        )),
      ),
    )
    const popup = document.body.appendChild(document.createElement('div'))
    const click = (target: Element) =>
      change(() =>
        target.dispatchEvent(new MouseEvent('click', { bubbles: true })),
      )
    const { panel } = engines[1]
    const [first, second] = container.querySelectorAll('.lc-workbench')

    for (const [target, open] of [
      [popup, true],
      [second.querySelector('.lc-main-area')!, true],
      [second.querySelector('.lc-right-area')!, false],
      [second.querySelector('.lc-top-area')!, false],
      [first.querySelector('.lc-right-area')!, false],
    ] as const) {
      await change(() => panel.show())
      await click(target)
      expect([target.className, panel.visible]).toEqual([
        target.className,
        open,
      ])
    }
    popup.remove()
  })
})
