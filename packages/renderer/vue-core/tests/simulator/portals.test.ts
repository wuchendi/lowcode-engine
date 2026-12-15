import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import * as Vue from 'vue'
import { defineComponent, nextTick, reactive, ref } from 'vue'
import type { Slots, VueComponent } from '../../src'
import { getAdapter } from '../../src'
import { createSimulatorRenderer } from '../../src/simulator/simulator'
import { SimulatorRendererView } from '../../src/simulator/simulator-view'
import { h, testComponent } from '../helpers/mount-renderer'
import { createStubDocument, createStubHost } from './stub-host'

const vue2 = Vue.version.startsWith('2.')

/** Shows its content in the body, as an element with the id. */
const Portal: VueComponent = vue2
  ? (defineComponent({
      // As ant-design-vue 1: an instance of its own in the body
      props: ['id'],
      mounted(this: any) {
        const el = document.body.appendChild(document.createElement('div'))
        const { id, $slots } = this
        const Vue2 = (Vue as any).default
        this.content = new Vue2({
          el,
          parent: this,
          render: (h: any) => h('div', { attrs: { id } }, $slots.default),
        })
      },
      beforeDestroy(this: any) {
        this.content.$destroy()
        this.content.$el.remove()
      },
      render: () => null,
    } as never) as VueComponent)
  : testComponent({
      props: ['id'],
      render: ({ props, slots }) =>
        h((Vue as any).Teleport, { to: 'body' }, {
          default: () => [h('div', { id: props.id }, slots)],
        } as Slots),
    })

const show = reactive({ dialog: true, popup: true })

/** A dialog: nothing in the place of its node. */
const Dialog = testComponent({
  // the state is the one of a component inside, the node does not update
  render: ({ slots }) => h(Inner, null, slots),
})
const Inner = testComponent({
  render: ({ slots }) =>
    show.dialog ? h(Portal, { id: 'dialog' }, slots) : null,
})

/** A select: an element, and a popup in the body. */
const Select = testComponent({
  render: () =>
    h(
      'div',
      { id: 'select' },
      {
        default: () =>
          show.popup
            ? [h(Portal, { id: 'popup' }, { default: () => [h('i')] })]
            : [],
      },
    ),
})
const Item = testComponent({ render: () => h('p', { id: 'item' }) })

/** Renders its root in place, later than it is mounted. */
const opened = ref(false)
const Late = testComponent({ render: () => h(LateInner) })
const LateInner = testComponent({
  render: () => (opened.value ? h('div', { id: 'late' }) : null),
})

/** Shows its content in place, where Vue 3 has a disabled teleport. */
const Disabled = testComponent({
  render: () =>
    vue2
      ? h('div', { id: 'disabled' })
      : h((Vue as any).Teleport, { to: 'body', disabled: true }, {
          default: () => [h('div', { id: 'disabled' })],
        } as Slots),
})

const components = { Dialog, Select, Item, Late, Disabled }

const schema = {
  componentName: 'Page',
  id: 'page',
  children: [
    {
      componentName: 'Dialog',
      id: 'dialog',
      children: [
        { componentName: 'Item', id: 'item' },
        { componentName: 'Select', id: 'select' },
      ],
    },
    { componentName: 'Late', id: 'late' },
    { componentName: 'Disabled', id: 'disabled' },
  ],
}

describe('components showing elsewhere than in their place', () => {
  let dispose: () => void
  let host: ReturnType<typeof createStubHost>
  let simulator: ReturnType<typeof createSimulatorRenderer>

  const settle = async () => {
    for (let i = 0; i < 5; i++) {
      await new Promise((resolve) => setTimeout(resolve, 0))
      await nextTick()
    }
  }
  const byId = (id: string) => document.getElementById(id) as HTMLElement
  const closest = (el: Element) => simulator.getClosestNodeInstance(el as never)
  const nodeAt = (id: string) => closest(byId(id))?.nodeId
  const rectsOf = (id: string) =>
    simulator.findDOMNodes(closest(byId(id))!.instance as never)

  async function mount() {
    const doc = createStubDocument({ id: 'doc', fileName: 'index', schema })
    host = createStubHost({ documents: [doc], currentDocument: doc })
    simulator = createSimulatorRenderer(host)
    simulator.components = { ...simulator.components, ...components }
    const container = document.body.appendChild(document.createElement('div'))
    container.appendChild(document.createElement('div'))
    const app = getAdapter().mount(
      SimulatorRendererView,
      { simulator },
      container.firstElementChild!,
      simulator.router,
    )
    simulator.router.replace('doc')
    dispose = () => {
      app.unmount()
      simulator.dispose()
      container.remove()
    }
    await settle()
  }

  beforeEach(() => {
    show.dialog = show.popup = true
    opened.value = false
  })
  afterEach(() => {
    dispose()
    vi.restoreAllMocks()
  })

  it('finds the node of teleported content', async () => {
    await mount()
    expect(byId('dialog').parentElement).toBe(document.body)
    expect(nodeAt('dialog')).toBe('dialog')
    expect(rectsOf('dialog')).toEqual([byId('dialog')])
    // the instance the node has without the mouse
    const { calls } = host.setInstances.mock
    const [record] = calls.find((call) => call[1] === 'dialog')?.[2] as never[]
    expect(simulator.findDOMNodes(record)).toEqual([byId('dialog')])
  })

  it('finds the nodes inside it first', async () => {
    await mount()
    expect(nodeAt('item')).toBe('item')
    const record = closest(byId('item'))!.instance
    expect(
      simulator.getClosestNodeInstance(record as never, 'dialog'),
    ).toMatchObject({ nodeId: 'dialog' })
    // the popup of one of them, moved out of the dialog
    expect(byId('dialog').contains(byId('popup'))).toBe(false)
    expect(nodeAt('popup')).toBe('select')
    expect(closest(byId('popup').querySelector('i')!)?.nodeId).toBe('select')
    expect(rectsOf('popup')).toEqual([byId('popup')])
    // it shows in its place, too
    expect(rectsOf('select')).toEqual([byId('select')])
  })

  it('finds content that comes after the mount and goes', async () => {
    show.dialog = false
    await mount()
    expect(byId('dialog')).toBeNull()
    for (let i = 0; i < 2; i++) {
      show.dialog = true
      await settle()
      const el = byId('dialog')
      expect(nodeAt('dialog')).toBe('dialog')
      expect(rectsOf('dialog')).toEqual([el])
      show.dialog = false
      await settle()
      expect(byId('dialog')).toBeNull()
      // left over, as by a transition
      document.body.appendChild(el)
      expect(closest(el)).toBeNull()
      el.remove()
    }
  })

  it('finds a root in place that comes after the mount', async () => {
    await mount()
    opened.value = true
    await settle()
    expect(nodeAt('late')).toBe('late')
    expect(rectsOf('late')).toEqual([byId('late')])
  })

  it('finds content whose teleport is disabled', async () => {
    await mount()
    expect(nodeAt('disabled')).toBe('disabled')
    expect(rectsOf('disabled')).toEqual([byId('disabled')])
  })

  it('finds nothing for other elements of the body', async () => {
    await mount()
    const other = document.body.appendChild(document.createElement('div'))
    expect(closest(other)).toBeNull()
    other.remove()
  })

  it('gives an element around fixed content the rects of the content', async () => {
    await mount()
    const wrapper = byId('dialog')
    const box = (width: number, height: number) =>
      ({ width, height }) as DOMRect
    const own = vi
      .spyOn(wrapper, 'getBoundingClientRect')
      .mockReturnValue(box(100, 0))
    vi.spyOn(byId('item'), 'getBoundingClientRect').mockReturnValue(box(50, 60))
    expect(simulator.getClientRects(wrapper)).toEqual([box(50, 60)])
    wrapper.style.overflow = 'hidden'
    expect(simulator.getClientRects(wrapper)).toEqual([box(100, 0)])
    wrapper.style.overflow = ''
    own.mockReturnValue(box(100, 10))
    expect(simulator.getClientRects(wrapper)).toEqual([box(100, 10)])
  })
})

// As Element UI's popover
if (vue2)
  it('finds the node of an element its component moved to the body', async () => {
    let instance: any
    const Popover = defineComponent({
      mounted(this: any) {
        instance = this
        document.body.appendChild(this.$refs.popper)
      },
      render: (h: any) => h('span', [h('b', { ref: 'popper' })]),
    } as never) as VueComponent
    const container = document.body.appendChild(document.createElement('div'))
    const app = getAdapter().mount(Popover, {}, container)
    const popper = instance.$refs.popper
    expect(getAdapter().portalsOf(instance, () => false)).toEqual([popper])
    app.unmount()
    popper.remove()
    instance.$el.remove()
  })
