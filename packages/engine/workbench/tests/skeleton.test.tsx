import { createServices } from '@cdlab996/lowcode-engine-core'
import { nextTick } from '@cdlab996/lowcode-shared'
import { act } from 'react'
import type { Root } from 'react-dom/client'
import { createRoot } from 'react-dom/client'
import { SkeletonEvents } from '../src/events'
import { Skeleton } from '../src/skeleton'
import type { IWidget } from '../src/widget/base-widget'

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean
}

const Content = () => <i className="content" />

const areaOf = (skeleton: Skeleton, item: unknown) =>
  (
    [
      'leftArea',
      'topArea',
      'subTopArea',
      'toolbar',
      'leftFixedArea',
      'leftFloatArea',
      'rightArea',
      'mainArea',
      'bottomArea',
      'stages',
    ] as const
  ).filter((name) =>
    (skeleton.areas[name].container.items as unknown[]).includes(item),
  )

describe('Skeleton areas', () => {
  let skeleton: Skeleton

  beforeEach(() => {
    skeleton = new Skeleton(createServices())
  })

  it.each([
    ['left', 'leftArea'],
    ['leftArea', 'leftArea'],
    ['right', 'rightArea'],
    ['rightArea', 'rightArea'],
    ['top', 'topArea'],
    ['topArea', 'topArea'],
    ['subTopArea', 'subTopArea'],
    ['toolbar', 'toolbar'],
    ['main', 'mainArea'],
    ['center', 'mainArea'],
    ['centerArea', 'mainArea'],
    ['mainArea', 'mainArea'],
    ['bottom', 'bottomArea'],
    ['bottomArea', 'bottomArea'],
    ['leftFixedArea', 'leftFixedArea'],
    ['leftFloatArea', 'leftFloatArea'],
    ['stages', 'stages'],
  ] as const)('puts an item of %s into %s', (area, name) => {
    const item = skeleton.add({
      type: 'Panel',
      name: 'item',
      area,
      content: Content,
    })
    expect(areaOf(skeleton, item)).toEqual([name])
  })

  it.each([
    ['Panel', 'leftFloatArea'],
    ['Widget', 'mainArea'],
    ['PanelDock', 'leftArea'],
    ['Dock', 'leftArea'],
  ])('puts a %s without an area into %s', (type, name) => {
    expect(areaOf(skeleton, skeleton.add({ type, name: 'item' }))).toEqual([
      name,
    ])
  })

  it('ignores an item of an unknown area', () => {
    expect(
      skeleton.add({ type: 'Widget', name: 'item', area: 'nowhere' as any }),
    ).toBeUndefined()
  })

  it.each([
    // [area, the first item opens on its own, one item at a time]
    ['leftFixedArea', false, true],
    ['leftFloatArea', false, true],
    ['bottomArea', false, true],
    ['rightArea', true, false],
  ] as const)('%s opens its panels', (area, first, exclusive) => {
    const [a, b] = ['a', 'b'].map((name) =>
      skeleton.add({ type: 'Panel', name, area, content: Content }),
    ) as IWidget[]
    expect(a.visible).toBe(first)
    a.show()
    b.show()
    expect([a.visible, b.visible]).toEqual([!exclusive, true])
  })

  it.each(['bottomArea', 'topArea'] as const)(
    '%s stays shown when it is shown twice',
    (area) => {
      skeleton.add({
        type: area === 'bottomArea' ? 'Panel' : 'Widget',
        name: 'item',
        area,
        content: Content,
      })
      skeleton.areas[area].show()
      skeleton.areas[area].show()
      expect(skeleton.areas[area].visible).toBe(true)
      skeleton.areas[area].hide()
      expect(skeleton.areas[area].visible).toBe(false)
    },
  )
})

describe('Skeleton widgets', () => {
  let container: HTMLDivElement
  let root: Root

  beforeEach(() => {
    globalThis.IS_REACT_ACT_ENVIRONMENT = true
    container = document.createElement('div')
    root = createRoot(container)
  })

  afterEach(() => act(() => root.unmount()))

  async function change(fn: () => void) {
    await act(async () => {
      fn()
      await nextTick()
    })
  }

  it.each([
    ['Widget', '.content'],
    ['Dock', '.content'],
    ['PanelDock', '.lc-dock'],
  ])('hides, shows, disables and enables a %s', async (type, selector) => {
    const skeleton = new Skeleton(createServices())
    const events: string[] = []
    for (const [key, name] of Object.entries(SkeletonEvents)) {
      if (key.startsWith('WIDGET_'))
        skeleton.events.on(name, () => events.push(key))
    }
    const widget = skeleton.add({
      type,
      name: 'item',
      area: 'topArea',
      content: Content,
    })!
    const shown = () => container.querySelectorAll(selector).length
    const disabled = () =>
      container.querySelectorAll('.lc-widget-disabled').length

    await change(() => root.render(widget.content))
    expect([shown(), disabled()]).toEqual([1, 0])
    await change(() => widget.hide())
    expect([widget.visible, shown()]).toEqual([false, 0])
    await change(() => widget.toggle())
    expect([widget.visible, shown()]).toEqual([true, 1])
    await change(() => widget.disable!())
    expect([widget.disabled, shown(), disabled()]).toEqual([true, 1, 1])
    await change(() => widget.enable!())
    expect([widget.disabled, shown(), disabled()]).toEqual([false, 1, 0])
    expect(events).toEqual([
      'WIDGET_SHOW',
      'WIDGET_HIDE',
      'WIDGET_SHOW',
      'WIDGET_DISABLE',
      'WIDGET_ENABLE',
    ])
  })

  it('calls onInit of a panel dock once its panel is there', () => {
    const skeleton = new Skeleton(createServices())
    const onInit = vi.fn((dock) => dock.panel?.name)
    skeleton.add({
      type: 'PanelDock',
      name: 'dock',
      panelName: 'pane',
      props: { onInit },
      content: Content,
    })
    expect(onInit).toHaveReturnedWith('pane')
  })
})
