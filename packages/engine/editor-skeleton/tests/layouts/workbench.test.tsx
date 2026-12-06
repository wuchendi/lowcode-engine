import { Editor, engineConfig } from '@cdlab996/lowcode-editor-core'
import { act } from 'react'
import type { Root } from 'react-dom/client'
import { createRoot } from 'react-dom/client'
import { Workbench } from '../../src/layouts/workbench'
import { Skeleton } from '../../src/skeleton'
import type { Panel } from '../../src/widget/panel'

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean
}

function Content() {
  return <div className="content" />
}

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

  it('opens the side panes at the stored sizes', () => {
    engineConfig.getPreference().set('leftPaneWidth', 420, 'skeleton')
    engineConfig.getPreference().set('rightAreaWidth', 9999, 'skeleton')
    const skeleton = new Skeleton(new Editor())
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

    act(() => {
      root.render(<Workbench skeleton={skeleton} />)
    })
    expect(container.querySelector('.lc-left-fixed-pane')).toBeNull()
    expect(panelOf('.lc-right-area')?.style.flexBasis).toBe('600px')
    expect(panelOf('.lc-workbench-center')?.style.flexBasis).toBe('auto')

    act(() => pinned.setActive(true))
    expect(panelOf('.lc-left-fixed-pane')?.style.flexBasis).toBe('420px')

    const float = skeleton.add({
      type: 'Panel',
      name: 'components',
      area: 'leftFloatArea',
      content: Content,
    }) as Panel
    act(() => float.setActive(true))
    expect(
      (container.querySelector('.lc-left-float-pane') as HTMLElement).style
        .width,
    ).toBe('420px')
  })
})
