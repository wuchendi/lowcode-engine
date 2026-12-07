import type { ComponentInstance } from '@cdlab996/lowcode-vue-core'
import { getAdapter, markScopedSlot } from '@cdlab996/lowcode-vue-core'
import { afterEach, describe, expect, it } from 'vitest'
import { defineComponent, getCurrentInstance, nextTick, ref } from 'vue'
import type { VueComponent } from '../../src'
import { h, mountRender, testComponent } from '../helpers/mount-renderer'

const text = (value: string) => getAdapter().text(value)

/** Directive hooks under both names: Vue 2 `bind`, Vue 3 `mounted`, ... */
function directive(hooks: {
  mounted?: (el: Element, binding: any) => void
  updated?: (el: Element, binding: any) => void
  unmounted?: (el: Element, binding: any) => void
}) {
  return {
    bind: hooks.mounted,
    mounted: hooks.mounted,
    update: hooks.updated,
    updated: hooks.updated,
    unbind: hooks.unmounted,
    unmounted: hooks.unmounted,
  }
}

/** A component that hands its instance to `onInstance` and renders `render`. */
function instanceComponent(
  onInstance: (instance: ComponentInstance) => void,
  render: () => object | null,
): VueComponent {
  return defineComponent({
    setup() {
      onInstance(getCurrentInstance()!.proxy as unknown as ComponentInstance)
      return render
    },
  } as never) as VueComponent
}

describe('adapter h', () => {
  const destroys: Array<() => void> = []

  afterEach(() => {
    for (const destroy of destroys.splice(0)) destroy()
  })

  async function mount(render: () => object | null) {
    const mounted = await mountRender(render)
    destroys.push(mounted.destroy)
    return mounted
  }

  it('renders every slot of a native tag as its children', async () => {
    const { el } = await mount(() =>
      h(
        'section',
        { class: 'x' },
        {
          default: () => [h('i', null, { default: () => [text('a')] })],
          extra: () => [h('b', null, { default: () => [text('b')] })],
        },
      ),
    )
    expect(el.tagName).toBe('SECTION')
    expect(el.classList.contains('x')).toBe(true)
    expect(el.innerHTML).toBe('<i>a</i><b>b</b>')
  })

  it('applies a directive registered through the adapter', async () => {
    const calls: unknown[] = []
    getAdapter().registerDirective(
      'adapter-probe',
      directive({ mounted: (_el, b) => calls.push(b.value) }),
    )
    // Not registered on the app
    const { el } = await mount(() =>
      h('div', { id: 'target', 'v-adapter-probe': 'x' }),
    )
    expect(calls).toEqual(['x'])
    expect(el.hasAttribute('v-adapter-probe')).toBe(false)
  })

  it('applies v-xxx props with argument and modifiers and updates them', async () => {
    const calls: unknown[] = []
    getAdapter().registerDirective(
      'arg-probe',
      directive({
        mounted: (_el, b) =>
          calls.push(['mounted', b.value, b.arg, b.modifiers]),
        updated: (_el, b) => calls.push(['updated', b.value]),
      }),
    )
    const value = ref(1)
    const { el } = await mount(() =>
      h('div', { id: 'target', 'v-arg-probe:arg.mod': value.value }),
    )
    expect(el.hasAttribute('v-arg-probe:arg.mod')).toBe(false)
    value.value = 2
    await nextTick()
    expect(calls).toEqual([
      ['mounted', 1, 'arg', { mod: true }],
      ['updated', 2],
    ])
  })

  it('adds and removes a directive of a rendered vnode', async () => {
    const calls: string[] = []
    getAdapter().registerDirective(
      'toggle-probe',
      directive({
        mounted: () => calls.push('mounted'),
        updated: () => calls.push('updated'),
        unmounted: () => calls.push('unmounted'),
      }),
    )
    const Child = testComponent({ render: () => h('p', { class: 'child' }) })
    // 0: no directive key, 1: the key, 2: the key removed again
    const step = ref(0)
    const props = () => (step.value === 1 ? { 'v-toggle-probe': true } : {})
    const { el } = await mount(() =>
      h('section', null, {
        default: () => [
          h('div', { key: 'el', id: 'el', ...props() }),
          h(Child, { key: 'comp', ...props() }),
          h(
            'span',
            { key: 'after' },
            {
              default: () => [text(String(step.value))],
            },
          ),
        ],
      }),
    )
    step.value = 1
    await nextTick()
    expect(calls).toEqual(['mounted', 'mounted'])
    step.value = 2
    await nextTick()
    expect(calls).toEqual(['mounted', 'mounted', 'unmounted', 'unmounted'])
    expect(el.querySelector('#el')).not.toBeNull()
    expect(el.querySelector('.child')).not.toBeNull()
    expect(el.querySelector('span')?.textContent).toBe('2')
  })

  it('passes the slots with slot props of a component as scoped slots', async () => {
    const Comp = testComponent({
      render: ({ slots }) =>
        h('div', null, {
          default: () => [
            h('p', null, { default: () => slots.default?.({ v: 'd' }) ?? [] }),
            h('i', null, { default: () => slots.extra?.({ v: 'e' }) ?? [] }),
          ],
        }),
    })
    const { el } = await mount(() =>
      h(
        Comp,
        {},
        {
          default: markScopedSlot((arg: any) => [
            h('span', null, { default: () => [text(arg.v)] }),
          ]),
          extra: markScopedSlot((arg: any) => [
            h('b', null, { default: () => [text(arg.v)] }),
          ]),
        },
      ),
    )
    expect(el.querySelector('p span')?.textContent).toBe('d')
    expect(el.querySelector('i b')?.textContent).toBe('e')
  })

  it('passes default content without slot props to the default slot', async () => {
    let slotted: unknown
    const Comp = defineComponent({
      render(this: { $slots: Record<string, any> }) {
        slotted = this.$slots.default
        const content = this.$slots.default
        return h('div', null, {
          default: () =>
            typeof content === 'function' ? content() : (content ?? []),
        })
      },
    } as never) as VueComponent
    const { el } = await mount(() =>
      h(
        Comp,
        {},
        {
          default: () => [h('span', null, { default: () => [text('child')] })],
        },
      ),
    )
    expect(el.querySelector('span')?.textContent).toBe('child')
    if (getAdapter().version === 2) {
      // As with Vue 2 templates, `$slots.default` holds the rendered vnodes
      // themselves (with their elements)
      expect((slotted as Array<{ elm: Node }>)[0].elm).toBe(el.firstChild)
    }
  })
})

describe('adapter domNodesOf', () => {
  const destroys: Array<() => void> = []

  afterEach(() => {
    for (const destroy of destroys.splice(0)) destroy()
  })

  async function mountInstance(render: () => object | null) {
    let instance!: ComponentInstance
    const Comp = instanceComponent((i) => (instance = i), render)
    const mounted = await mountRender(() => h(Comp))
    destroys.push(mounted.destroy)
    return instance
  }

  it('returns the root element for an element root', async () => {
    const instance = await mountInstance(() => h('div'))
    expect(getAdapter().domNodesOf(instance)).toEqual([instance.$el])
  })

  it('returns null for an empty render comment root', async () => {
    const instance = await mountInstance(() => null)
    expect(instance.$el?.nodeType).toBe(Node.COMMENT_NODE)
    expect(getAdapter().domNodesOf(instance)).toBeNull()
  })

  it('returns null for a v-if false comment root', async () => {
    const show = ref(false)
    const instance = await mountInstance(() => (show.value ? h('div') : null))
    expect(getAdapter().domNodesOf(instance)).toBeNull()
  })

  it('returns only the instance root, not its siblings', async () => {
    let child!: ComponentInstance
    const Child = instanceComponent(
      (i) => (child = i),
      () => h('span', { id: 'child' }),
    )
    const mounted = await mountRender(() =>
      h('div', null, {
        default: () => [h('i', { id: 'before' }), h(Child), h('b')],
      }),
    )
    destroys.push(mounted.destroy)

    const nodes = getAdapter().domNodesOf(child)
    expect(nodes).toHaveLength(1)
    expect(nodes?.[0]).toBe(child.$el)
  })

  it('finds the DOM nodes of a component rendering the adapter Fragment', async () => {
    const instance = await mountInstance(() =>
      h(getAdapter().Fragment, null, {
        default: () => [
          h('p', null, { default: () => [text('one')] }),
          h('p', null, { default: () => [text('two')] }),
        ],
      }),
    )
    const nodes = getAdapter().domNodesOf(instance)
    // Vue 3 renders a fragment (one node per child), Vue 2 one root element
    expect(nodes).toHaveLength(getAdapter().version === 3 ? 2 : 1)
    expect(nodes?.map((n) => n.textContent).join('')).toBe('onetwo')
  })
})
