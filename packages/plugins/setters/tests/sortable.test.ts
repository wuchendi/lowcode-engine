// @vitest-environment jsdom
import * as React from 'react'
import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { describe, expect, it, vi } from 'vitest'
import Sortable from '../src/setter/array-setter/sortable'

/** Give a card a fixed layout box; reading it too often means a stuck loop */
function layout(node: Element, top: number, height: number) {
  let reads = 0
  node.getBoundingClientRect = () => {
    if (++reads > 100) throw new Error('locate() did not advance')
    return { top, height, left: 0, width: 100 } as DOMRect
  }
}

function dragEvent(type: string, target: EventTarget, clientY: number) {
  const event = new MouseEvent(type, {
    bubbles: true,
    cancelable: true,
    clientY,
  })
  // `locate()` compares `view` with the global window
  Object.defineProperty(event, 'view', { value: window })
  target.dispatchEvent(event)
}

describe('Sortable', () => {
  it('skips a zero-height card while locating the drop target', () => {
    vi.useFakeTimers()
    const onSort = vi.fn()
    const container = document.createElement('div')
    document.body.appendChild(container)
    const root = createRoot(container)
    act(() =>
      root.render(
        React.createElement(Sortable, {
          onSort,
          children: ['a', 'hidden', 'b', 'c'].map((id) =>
            React.createElement('span', { key: id }, id),
          ),
        }),
      ),
    )
    const [a, hidden, b, c] = [
      ...container.querySelectorAll('.lc-sortable-card'),
    ] as HTMLElement[]
    layout(a!, 0, 20)
    layout(hidden!, 20, 0)
    layout(b!, 20, 20)
    layout(c!, 40, 20)

    // Drag `a` to the lower half of `b`: it lands before `c`
    dragEvent('dragstart', a!, 5)
    dragEvent('dragover', document, 35)
    dragEvent('dragend', document, 35)

    expect(onSort).toHaveBeenCalledWith(['hidden', 'b', 'a', 'c'])
    act(() => root.unmount())
    container.remove()
    vi.useRealTimers()
  })
})
