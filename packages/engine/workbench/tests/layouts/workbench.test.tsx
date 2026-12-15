import { createServices, EngineConfig } from '@cdlab996/lowcode-engine-core'
import { nextTick } from '@cdlab996/lowcode-shared'
import { act, createRef, useEffect } from 'react'
import type { Root } from 'react-dom/client'
import { createRoot } from 'react-dom/client'
import { Workbench } from '../../src/layouts/workbench'
import { Skeleton } from '../../src/skeleton'
import type { Panel } from '../../src/widget/panel'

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

function Content() {
  return <div className="content" />
}

// Stored for the page: every config reads the same
const preference = new EngineConfig().getPreference()

describe('Workbench splitter', () => {
  let container: HTMLDivElement
  let root: Root

  beforeEach(() => {
    globalThis.IS_REACT_ACT_ENVIRONMENT = true
    // jsdom has no ResizeObserver; the splitter then keeps the configured sizes
    vi.stubGlobal(
      'ResizeObserver',
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    )
    container = document.createElement('div')
    document.body.appendChild(container)
    root = createRoot(container)
  })

  afterEach(() => {
    act(() => root.unmount())
    container.remove()
    localStorage.clear()
    vi.unstubAllGlobals()
  })

  const panelOf = (selector: string) =>
    container.querySelector(selector)?.closest('.ant-splitter-panel') as
      | HTMLElement
      | undefined

  it('opens the side panes at the stored sizes', async () => {
    preference.set('leftPaneWidth', 420, 'skeleton')
    preference.set('rightAreaWidth', 9999, 'skeleton')
    const skeleton = new Skeleton(createServices())
    skeleton.add({
      type: 'Panel',
      name: 'settings',
      area: 'rightArea',
      content: Content,
    })
    const pinned = skeleton.add({
      type: 'Panel',
      name: 'outline',
      area: 'leftFixedArea',
      content: Content,
    }) as Panel

    await change(() => {
      root.render(<Workbench skeleton={skeleton} />)
    })
    expect(container.querySelector('.lc-left-fixed-pane')).toBeNull()
    expect(panelOf('.lc-right-area')?.style.flexBasis).toBe('600px')
    expect(panelOf('.lc-workbench-center')?.style.flexBasis).toBe('auto')

    await change(() => pinned.setActive(true))
    expect(panelOf('.lc-left-fixed-pane')?.style.flexBasis).toBe('420px')

    const float = skeleton.add({
      type: 'Panel',
      name: 'components',
      area: 'leftFloatArea',
      content: Content,
    }) as Panel
    await change(() => float.setActive(true))
    expect(
      (container.querySelector('.lc-left-float-pane') as HTMLElement).style
        .width,
    ).toBe('420px')
  })

  it('keeps the center mounted when the side panes show and hide', async () => {
    let mounts = 0
    function Canvas() {
      useEffect(() => {
        mounts += 1
      }, [])
      return <div className="canvas" />
    }
    const skeleton = new Skeleton(createServices())
    skeleton.add({
      type: 'Widget',
      name: 'canvas',
      area: 'mainArea',
      content: Canvas,
    })
    skeleton.add({
      type: 'Panel',
      name: 'settings',
      area: 'rightArea',
      content: Content,
    })
    const pinned = skeleton.add({
      type: 'Panel',
      name: 'outline',
      area: 'leftFixedArea',
      content: Content,
    }) as Panel

    await change(() => {
      root.render(<Workbench skeleton={skeleton} />)
    })
    const canvas = container.querySelector('.canvas')
    expect(canvas).not.toBeNull()
    const shown = () => [
      !!container.querySelector('.lc-left-fixed-pane'),
      !!container.querySelector('.lc-right-area'),
    ]
    const steps: [() => void, boolean[]][] = [
      [() => pinned.setActive(true), [true, true]],
      [() => skeleton.areas.rightArea.hide(), [true, false]],
      [() => pinned.setActive(false), [false, false]],
      [() => skeleton.areas.rightArea.show(), [false, true]],
    ]
    for (const [step, expected] of steps) {
      await change(step)
      expect(shown()).toEqual(expected)
      expect(container.querySelector('.canvas')).toBe(canvas)
      expect(mounts).toBe(1)
    }
  })

  it('a hidden side pane keeps its width when the other one is resized', async () => {
    preference.set('leftPaneWidth', 420, 'skeleton')
    preference.set('rightAreaWidth', 400, 'skeleton')
    const skeleton = new Skeleton(createServices())
    skeleton.add({
      type: 'Panel',
      name: 'settings',
      area: 'rightArea',
      content: Content,
    })
    const pinned = skeleton.add({
      type: 'Panel',
      name: 'outline',
      area: 'leftFixedArea',
      content: Content,
    }) as Panel
    const ref = createRef<Workbench>()
    await change(() => {
      root.render(<Workbench ref={ref} skeleton={skeleton} />)
    })
    // jsdom lays nothing out: no drag, the handlers of the splitter instead
    const workbench = ref.current as any
    const resize = (sizes: number[]) =>
      change(() => {
        workbench.handleResize(sizes)
        workbench.handleResizeEnd(sizes)
      })
    const stored = () => [
      preference.get('leftPaneWidth', 'skeleton'),
      preference.get('rightAreaWidth', 'skeleton'),
    ]

    await resize([0, 500, 350])
    expect(stored()).toEqual([420, 350])
    expect(ref.current!.state).toEqual({
      leftPaneWidth: 420,
      rightAreaWidth: 350,
    })

    await change(() => {
      pinned.setActive(true)
      skeleton.areas.rightArea.hide()
    })
    await resize([450, 500, 0])
    expect(stored()).toEqual([450, 350])
    await change(() => skeleton.areas.rightArea.show())
    expect(panelOf('.lc-left-fixed-pane')?.style.flexBasis).toBe('450px')
    expect(panelOf('.lc-right-area')?.style.flexBasis).toBe('350px')
  })
})
