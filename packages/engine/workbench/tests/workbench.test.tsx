import { DesignerToken } from '@cdlab996/lowcode-designer'
import { createServices } from '@cdlab996/lowcode-engine-core'
import { nextTick } from '@cdlab996/lowcode-shared'
import type {
  WorkbenchArea,
  WorkbenchItemConfig,
} from '@cdlab996/lowcode-types'
import { cleanup, fireEvent, render } from '@testing-library/react'
import { act } from 'react'
import { WorkbenchView } from '../src/layouts/workbench-view'
import { Workbench } from '../src/workbench'

const widgetAreas = ['top', 'subTop', 'toolbar', 'left', 'main'] as const
const panelAreas = ['left', 'bottom', 'right'] as const

/** Where the items of an area are */
const SELECTOR: Record<WorkbenchArea, string> = {
  top: '.lc-top-area',
  subTop: '.lc-sub-top-area',
  toolbar: '.lc-toolbar',
  left: '.lc-left-area',
  main: '.lc-main-area',
  bottom: '.lc-bottom-area.lc-area-visible',
  right: '.lc-right-area',
}

let workbench: Workbench
let canvasReady: (() => void)[]

const $ = (selector: string) => document.querySelector<HTMLElement>(selector)

async function change(fn: () => unknown) {
  await act(async () => {
    fn()
    await nextTick()
  })
}

/** Adds an item whose content has its name as the class. */
const add = (config: Partial<WorkbenchItemConfig> & { name: string }) =>
  workbench.add({
    content: <i className={config.name} />,
    ...config,
  } as WorkbenchItemConfig)

beforeEach(() => {
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  )
  const services = createServices()
  canvasReady = []
  services.provide(
    DesignerToken,
    () =>
      ({
        project: {
          onRendererReady(fn: () => void) {
            canvasReady.push(fn)
            return () => canvasReady.splice(canvasReady.indexOf(fn), 1)
          },
        },
      }) as never,
  )
  workbench = new Workbench(services)
})

afterEach(() => {
  cleanup()
  localStorage.clear()
  vi.unstubAllGlobals()
})

const show = () => change(() => render(<WorkbenchView workbench={workbench} />))

describe('widgets', () => {
  it.each(widgetAreas)(
    'one at %s shows, hides, is disabled and removed',
    async (area) => {
      const widget = add({ type: 'widget', name: 'item', area })
      await show()
      const item = () => $(`${SELECTOR[area]} .item`)
      const disabled = () => !!item()?.closest('.lc-widget-disabled')
      expect([widget.visible, !!item()]).toEqual([true, true])
      await change(() => widget.hide())
      expect([widget.visible, !!item()]).toEqual([false, false])
      // No bar is left for it, the main area stays
      expect(!!$(SELECTOR[area])).toBe(area === 'main')
      await change(() => widget.toggle())
      expect([widget.visible, !!item()]).toEqual([true, true])
      await change(() => widget.disable())
      expect(disabled()).toBe(true)
      await change(() => widget.enable())
      expect(disabled()).toBe(false)
      await change(() => widget.remove())
      expect(item()).toBeNull()
      expect(workbench.get('item')).toBeUndefined()
    },
  )

  it('one without content is a button', async () => {
    const onClick = vi.fn()
    add({
      type: 'widget',
      name: 'help',
      area: 'left',
      content: undefined,
      title: { type: 'i18n', 'zh-CN': 'Help', 'en-US': 'Help' },
      onClick,
    })
    await show()
    const button = $('.lc-left-area .lc-dock')!
    expect(button.textContent).toBe('Help')
    fireEvent.click(button)
    expect(onClick).toHaveBeenCalledOnce()
  })

  it('come by their index, then as added, at their side', async () => {
    for (const [name, align, index] of [
      ['a', 'bottom', 0],
      ['b', undefined, 2],
      ['c', undefined, 0],
      ['d', 'top', 0],
      ['e', undefined, -1],
    ] as const) {
      add({ type: 'widget', name, area: 'left', align, index })
    }
    await show()
    const names = (part: string) =>
      [...document.querySelectorAll(`.lc-left-area-${part} i`)].map(
        (item) => item.className,
      )
    expect([names('top'), names('bottom')]).toEqual([
      ['e', 'c', 'd', 'b'],
      ['a'],
    ])
  })
})

describe('panels', () => {
  it.each(panelAreas)('one at %s opens and closes', async (area) => {
    const panel = add({ type: 'panel', name: 'item', area, title: 'Item' })
    await show()
    const pane = () => $('[data-name="item"]')
    const open = () => !!pane() && !pane()!.classList.contains('hidden')
    expect([panel.visible, open()]).toEqual([
      area === 'right',
      area === 'right',
    ])
    const changes: boolean[] = []
    const off = panel.onChangeVisible((visible) => changes.push(visible))
    await change(() => panel.show())
    expect([panel.visible, open()]).toEqual([true, true])
    expect($('[data-name="item"] .lc-panel-title')!.textContent).toBe('Item')
    await change(() => panel.hide())
    expect([panel.visible, open()]).toEqual([false, false])
    expect(changes).toEqual(area === 'right' ? [false] : [true, false])
    off()
    await change(() => panel.toggle())
    expect(changes.length).toBe(area === 'right' ? 1 : 2)
    expect([panel.visible, open()]).toEqual([true, true])
    await change(() => panel.remove())
    expect(pane()).toBeNull()
  })

  it.each([
    ['left', false],
    ['bottom', false],
    ['right', true],
  ] as const)('at %s, several open at once: %s', (area, several) => {
    const a = add({ type: 'panel', name: 'a', area, open: true })
    const b = add({ type: 'panel', name: 'b', area })
    expect(a.visible).toBe(true)
    b.show()
    expect([a.visible, b.visible]).toEqual([several, true])
  })

  it('a pinned and a floating one close each other', () => {
    const a = add({ type: 'panel', name: 'a', area: 'left', pinned: true })
    const b = add({ type: 'panel', name: 'b', area: 'left' })
    a.show()
    b.show()
    expect([a.visible, b.visible]).toEqual([false, true])
    a.show()
    expect([a.visible, b.visible]).toEqual([true, false])
  })

  it('the button of one at the left toggles it', async () => {
    const panel = add({
      type: 'panel',
      name: 'item',
      area: 'left',
      title: 'Item',
    })
    await show()
    const dock = $('[data-dock="item"] .lc-dock')!
    for (const open of [true, false, true]) {
      // The press is what could close a floating panel
      await change(() => {
        fireEvent.mouseDown(dock)
        fireEvent.click(dock)
      })
      expect(panel.visible).toBe(open)
      expect(dock.classList.contains('actived')).toBe(open)
    }
  })

  it('the buttons of its heading pin and close it, and the pin is kept', async () => {
    const config = {
      type: 'panel',
      name: 'item',
      area: 'left',
      title: 'Item',
    } as const
    const panel = add({ ...config, open: true })
    await show()
    expect($('.lc-left-float-pane.lc-area-visible .item')).not.toBeNull()
    await change(() => fireEvent.click($('.lc-pane-icon-fix')!))
    expect($('.lc-left-fixed-pane .item')).not.toBeNull()
    await change(() => fireEvent.click($('.lc-pane-icon-close')!))
    expect(panel.visible).toBe(false)
    expect($('.lc-left-fixed-pane')).toBeNull()

    await change(() => panel.remove())
    await change(() => add({ ...config, open: true }))
    expect($('.lc-left-fixed-pane .item')).not.toBeNull()
  })

  it('has no heading without a title or with `hideTitleBar`', async () => {
    add({ type: 'panel', name: 'plain', area: 'right' })
    add({
      type: 'panel',
      name: 'bare',
      area: 'left',
      title: 'Bare',
      hideTitleBar: true,
      open: true,
    })
    await show()
    expect($('.lc-right-area > .lc-panel .plain')).not.toBeNull()
    expect($('.lc-left-float-pane .lc-panel .bare')).not.toBeNull()
    expect($('.lc-panel-title, .lc-pane-icon-close')).toBeNull()
  })

  it('closes the right area with its last panel', async () => {
    const a = add({ type: 'panel', name: 'a', area: 'right' })
    const b = add({ type: 'panel', name: 'b', area: 'right', open: false })
    await show()
    await change(() => b.show())
    await change(() => a.hide())
    expect($(SELECTOR.right)).not.toBeNull()
    await change(() => b.hide())
    expect($(SELECTOR.right)).toBeNull()
  })
})

describe('needsCanvas', () => {
  it('disables an item until the canvas is ready', async () => {
    add({ type: 'widget', name: 'own', area: 'top', needsCanvas: true })
    const panel = add({
      type: 'panel',
      name: 'pane',
      area: 'left',
      title: 'Pane',
      needsCanvas: true,
    })
    await show()
    const disabled = () =>
      document.querySelectorAll('.lc-widget-disabled').length
    expect(disabled()).toBe(2)
    // Its own state stays its own
    panel.disable()
    await change(() => {
      for (const ready of [...canvasReady]) ready()
    })
    expect(disabled()).toBe(1)
    await change(() => panel.enable())
    expect(disabled()).toBe(0)
  })

  it('stops waiting when the item is removed', () => {
    const panel = add({
      type: 'panel',
      name: 'pane',
      area: 'left',
      needsCanvas: true,
    })
    expect(canvasReady).toHaveLength(1)
    panel.remove()
    expect(canvasReady).toHaveLength(0)
  })
})

describe('add', () => {
  it.each([
    ...panelAreas.slice(1).map((area) => ['widget', area]),
    ...widgetAreas.filter((a) => a !== 'left').map((area) => ['panel', area]),
    ['widget', 'leftArea'],
  ])('refuses a %s at %s', (type, area) => {
    expect(() => add({ type, name: 'item', area } as never)).toThrow(
      `The ${type} "item" cannot be in the area "${area}"`,
    )
  })

  it('refuses a name that is taken, wherever', () => {
    add({ type: 'widget', name: 'item', area: 'top' })
    expect(() => add({ type: 'panel', name: 'item', area: 'left' })).toThrow(
      '"item" is in the workbench already',
    )
  })
})
