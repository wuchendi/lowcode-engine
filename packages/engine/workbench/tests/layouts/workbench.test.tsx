import { createServices, EngineConfig } from '@cdlab996/lowcode-engine-core'
import { nextTick } from '@cdlab996/lowcode-shared'
import { act, createRef, useEffect } from 'react'
import type { Root } from 'react-dom/client'
import { createRoot } from 'react-dom/client'
import type { Panel } from '../../src/items'
import { WorkbenchView } from '../../src/layouts/workbench-view'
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
    preference.set('leftPaneWidth', 420, 'workbench')
    preference.set('rightAreaWidth', 9999, 'workbench')
    const workbench = new Workbench(createServices())
    const settings = workbench.add({
      type: 'panel',
      name: 'settings',
      area: 'right',
      content: Content,
    })
    const pinned = workbench.add({
      type: 'panel',
      name: 'outline',
      area: 'left',
      pinned: true,
      content: Content,
    }) as Panel

    await change(() => {
      root.render(<WorkbenchView workbench={workbench} />)
    })
    expect(container.querySelector('.lc-left-fixed-pane')).toBeNull()
    expect(panelOf('.lc-right-area')?.style.flexBasis).toBe('600px')
    expect(panelOf('.lc-workbench-center')?.style.flexBasis).toBe('auto')

    await change(() => pinned.show())
    expect(panelOf('.lc-left-fixed-pane')?.style.flexBasis).toBe('420px')

    const float = workbench.add({
      type: 'panel',
      name: 'components',
      area: 'left',
      content: Content,
    }) as Panel
    await change(() => float.show())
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
    const workbench = new Workbench(createServices())
    workbench.add({
      type: 'widget',
      name: 'canvas',
      area: 'main',
      content: Canvas,
    })
    const settings = workbench.add({
      type: 'panel',
      name: 'settings',
      area: 'right',
      content: Content,
    })
    const pinned = workbench.add({
      type: 'panel',
      name: 'outline',
      area: 'left',
      pinned: true,
      content: Content,
    }) as Panel

    await change(() => {
      root.render(<WorkbenchView workbench={workbench} />)
    })
    const canvas = container.querySelector('.canvas')
    expect(canvas).not.toBeNull()
    const shown = () => [
      !!container.querySelector('.lc-left-fixed-pane'),
      !!container.querySelector('.lc-right-area'),
    ]
    const steps: [() => void, boolean[]][] = [
      [() => pinned.show(), [true, true]],
      [() => settings.hide(), [true, false]],
      [() => pinned.hide(), [false, false]],
      [() => settings.show(), [false, true]],
    ]
    for (const [step, expected] of steps) {
      await change(step)
      expect(shown()).toEqual(expected)
      expect(container.querySelector('.canvas')).toBe(canvas)
      expect(mounts).toBe(1)
    }
  })

  it('a hidden side pane keeps its width when the other one is resized', async () => {
    preference.set('leftPaneWidth', 420, 'workbench')
    preference.set('rightAreaWidth', 400, 'workbench')
    const workbench = new Workbench(createServices())
    const settings = workbench.add({
      type: 'panel',
      name: 'settings',
      area: 'right',
      content: Content,
    })
    const pinned = workbench.add({
      type: 'panel',
      name: 'outline',
      area: 'left',
      pinned: true,
      content: Content,
    }) as Panel
    const ref = createRef<WorkbenchView>()
    await change(() => {
      root.render(<WorkbenchView ref={ref} workbench={workbench} />)
    })
    // jsdom lays nothing out: no drag, the handlers of the splitter instead
    const view = ref.current as any
    const resize = (sizes: number[]) =>
      change(() => {
        view.handleResize(sizes)
        view.handleResizeEnd(sizes)
      })
    const stored = () => [
      preference.get('leftPaneWidth', 'workbench'),
      preference.get('rightAreaWidth', 'workbench'),
    ]

    await resize([0, 500, 350])
    expect(stored()).toEqual([420, 350])
    expect(ref.current!.state).toEqual({
      leftPaneWidth: 420,
      rightAreaWidth: 350,
    })

    await change(() => {
      pinned.show()
      settings.hide()
    })
    await resize([450, 500, 0])
    expect(stored()).toEqual([450, 350])
    await change(() => settings.show())
    expect(panelOf('.lc-left-fixed-pane')?.style.flexBasis).toBe('450px')
    expect(panelOf('.lc-right-area')?.style.flexBasis).toBe('350px')
  })
})
