import { Editor } from '@cdlab996/lowcode-editor-core'
import { act, useEffect, useState } from 'react'
import type { Root } from 'react-dom/client'
import { createRoot } from 'react-dom/client'
import LeftFixedPane from '../../src/layouts/left-fixed-pane'
import LeftFloatPane from '../../src/layouts/left-float-pane'
import { Skeleton } from '../../src/skeleton'
import type { Panel } from '../../src/widget/panel'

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
  })

  it('keeps the panel content mounted when it is pinned and unpinned', () => {
    const skeleton = new Skeleton(new Editor())
    const panel = skeleton.add({
      type: 'Panel',
      name: 'counterPanel',
      area: 'leftFloatArea',
      content: Counter,
      props: { title: 'Counter' },
    }) as Panel

    act(() => {
      root.render(
        <>
          <LeftFloatPane area={skeleton.leftFloatArea} />
          <LeftFixedPane area={skeleton.leftFixedArea} />
        </>,
      )
    })
    act(() => panel.setActive(true))

    const counter = () => container.querySelector('.counter') as HTMLElement
    act(() => counter().click())
    act(() => counter().click())
    expect(counter().textContent).toBe('2')
    expect(mounts).toBe(1)

    act(() => skeleton.toggleFloatStatus(panel))
    expect(panel.isChildOfFixedArea()).toBe(true)
    expect(container.querySelector('.lc-left-fixed-pane .counter')).toBe(
      counter(),
    )

    act(() => skeleton.toggleFloatStatus(panel))
    expect(panel.isChildOfFloatArea()).toBe(true)
    expect(container.querySelector('.lc-left-float-pane .counter')).toBe(
      counter(),
    )

    expect(mounts).toBe(1)
    expect(counter().textContent).toBe('2')
  })
})
