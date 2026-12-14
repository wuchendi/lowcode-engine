import { act, render } from '@testing-library/react'
import { ref } from '@vue/reactivity'
import { Component, createElement, PureComponent, StrictMode } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { nextTick } from '../src'
import { observer } from '../src/react'

/** Changes reactive state and lets the queued renders run. */
async function change(fn: () => void) {
  await act(async () => {
    fn()
    await nextTick()
  })
}

describe('observer', () => {
  it('re-renders a function component once for a burst of changes', async () => {
    const count = ref(0)
    const renders = vi.fn()
    const View = observer(function View() {
      renders()
      return createElement('span', null, count.value)
    })
    const { container } = render(createElement(View))
    expect(container.textContent).toBe('0')
    await change(() => {
      count.value = 1
      count.value = 2
    })
    expect(container.textContent).toBe('2')
    expect(renders).toHaveBeenCalledTimes(2)
  })

  it('changes a class in place and stops tracking on unmount', async () => {
    const name = ref('a')
    const renders = vi.fn()
    class View extends Component {
      render() {
        renders()
        return createElement('span', null, name.value)
      }
    }
    expect(observer(View)).toBe(View)
    const { container, unmount } = render(createElement(View))
    await change(() => {
      name.value = 'b'
    })
    expect(container.textContent).toBe('b')
    unmount()
    await change(() => {
      name.value = 'c'
    })
    expect(renders).toHaveBeenCalledTimes(2)
  })

  it('skips the render of a class on shallowly equal props', async () => {
    const renders = vi.fn()
    class Child extends Component<{ value: number }> {
      render() {
        renders()
        return createElement('i', null, this.props.value)
      }
    }
    observer(Child)
    const tick = ref(0)
    const Parent = observer(function Parent() {
      tick.value
      return createElement(Child, { value: 1 })
    })
    render(createElement(Parent))
    await change(() => {
      tick.value = 1
    })
    expect(renders).toHaveBeenCalledTimes(1)
  })

  it('keeps the shouldComponentUpdate of a PureComponent', () => {
    class View extends PureComponent {
      render() {
        return null
      }
    }
    const own = View.prototype.shouldComponentUpdate
    observer(View)
    expect(View.prototype.shouldComponentUpdate).toBe(own)
  })

  it('tracks again after a StrictMode remount', async () => {
    const count = ref(0)
    class ClassView extends Component {
      render() {
        return createElement('b', null, count.value)
      }
    }
    observer(ClassView)
    const FnView = observer(function FnView() {
      return createElement('i', null, count.value)
    })
    const { container } = render(
      createElement(
        StrictMode,
        null,
        createElement(ClassView),
        createElement(FnView),
      ),
    )
    await change(() => {
      count.value = 5
    })
    expect(container.textContent).toBe('55')
  })
})
