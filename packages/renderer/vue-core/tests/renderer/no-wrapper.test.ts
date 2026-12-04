import { afterEach, describe, expect, it, vi } from 'vitest'
import * as Vue from 'vue'
import type { MountedRenderer } from '../helpers/mount-renderer'
import {
  h,
  mountRender,
  mountRenderer,
  settle,
  testComponent,
} from '../helpers/mount-renderer'

const isVue2 = Vue.version.startsWith('2.')

/** Name of the component of a vnode, on either Vue version. */
function componentName(vnode: Record<string, any>): string | undefined {
  if (isVue2) {
    return vnode.componentOptions?.Ctor?.options?.name
  }
  return typeof vnode.type === 'object' ? vnode.type.name : undefined
}

/** Like ant-design-vue's Select / Tabs: reads the child vnodes. */
const XList = testComponent({
  name: 'XList',
  render: ({ slots }) => {
    const children = (slots.default?.() ?? []) as Record<string, any>[]
    const names = children.map(componentName).filter(Boolean)
    return h('ul', { 'data-children': names.join(',') }, {
      default: () => children,
    } as never)
  },
})

const XItem = testComponent({
  name: 'XItem',
  props: ['label'],
  render: ({ props }) =>
    h('li', null, { default: () => [String(props.label)] } as never),
})

describe('nodes render as their component vnodes', () => {
  let mounted: MountedRenderer | undefined

  afterEach(() => {
    mounted?.destroy()
    mounted = undefined
  })

  for (const designMode of ['live', 'design'] as const) {
    it(`gives a component its children's vnodes (${designMode})`, async () => {
      mounted = await mountRenderer({
        schema: {
          componentName: 'Page',
          id: 'page',
          children: [
            {
              componentName: 'XList',
              id: 'list',
              children: [
                { componentName: 'XItem', id: 'a', props: { label: 'A' } },
                {
                  componentName: 'XItem',
                  id: 'b',
                  loop: [1, 2],
                  props: { label: 'B' },
                },
              ],
            },
          ],
        },
        components: { XList, XItem },
        designMode,
      })
      const list = mounted.el.querySelector('ul')!
      expect(list.dataset.children).toBe('XItem,XItem,XItem')
      expect(list.textContent).toBe('ABB')
    })
  }
})

describe('design mode updates', () => {
  let mounted: MountedRenderer | undefined

  afterEach(() => {
    mounted?.destroy()
    mounted = undefined
  })

  it('re-renders a changed node, not its unchanged siblings', async () => {
    const renders: Record<string, number> = {}
    const XCount = testComponent({
      name: 'XCount',
      props: ['label'],
      render: ({ props }) => {
        renders[props.label] = (renders[props.label] ?? 0) + 1
        return h('i', null, { default: () => [String(props.label)] } as never)
      },
    })
    const listeners = new Map<string, (info: object) => void>()
    const nodeOf = (schema: Record<string, unknown>) => ({
      isLocked: false,
      parent: null,
      export: () => schema,
      getProp: () => null,
      getPropValue: () => undefined,
      isContainer: () => false,
      onChildrenChange: () => () => {},
      onPropChange: (listener: (info: object) => void) => {
        listeners.set(schema.id as string, listener)
        return () => {}
      },
    })
    const changed = {
      componentName: 'XCount',
      id: 'changed',
      props: { label: 'x' },
    }
    const sibling = {
      componentName: 'XCount',
      id: 'sibling',
      props: { label: 's' },
    }
    const nodes: Record<string, unknown> = {
      changed: nodeOf(changed),
      sibling: nodeOf(sibling),
    }
    mounted = await mountRenderer({
      schema: {
        componentName: 'Page',
        id: 'page',
        children: [changed, sibling],
      },
      components: { XCount },
      designMode: 'design',
      getNode: ((id: string) => nodes[id] ?? null) as never,
    })
    expect(mounted.el.textContent).toBe('xs')
    const before = { ...renders }

    listeners.get('changed')!({
      key: 'label',
      prop: { path: ['label'] },
      newValue: 'y',
      oldValue: 'x',
    })
    await mounted.flush()

    expect(mounted.el.textContent).toBe('ys')
    expect(renders.y).toBe(1)
    expect(renders.s).toBe(before.s)
  })
})

/** Component instance of a rendered vnode, on either Vue version. */
function vnodeInstance(vnode: Record<string, any>): unknown {
  return isVue2 ? vnode.componentInstance : vnode.component?.proxy
}

/**
 * Like Element UI's Tabs: reads its panes from the default slot vnodes after
 * every update and stores their instances (re-rendering when they change).
 * Vue 2 reads `$slots.default`, Vue 3 the vnodes it rendered.
 */
let tabs: { panes: unknown[] } | undefined
let tabsRenders = 0
const Tabs = Vue.defineComponent({
  name: 'Tabs',
  data: () => ({ panes: [] as unknown[] }),
  methods: {
    calcPanes(this: any) {
      const vnodes = (
        isVue2 ? (this.$slots.default ?? []) : this.$.subTree.children
      ) as Record<string, any>[]
      const panes = vnodes
        .filter((v) => componentName(v) === 'TabPane')
        .map(vnodeInstance)
      const changed =
        panes.length !== this.panes.length ||
        panes.some((pane, i) => pane !== this.panes[i])
      if (changed) this.panes = panes
    },
  },
  mounted(this: any) {
    tabs = this
    this.calcPanes()
  },
  updated(this: any) {
    this.calcPanes()
  },
  render(this: any) {
    tabsRenders++
    const content = this.$slots.default
    return h(
      'div',
      { class: 'tabs', 'data-panes': this.panes.length },
      {
        default: () =>
          typeof content === 'function' ? content() : (content ?? []),
      },
    )
  },
} as never)
const TabPane = testComponent({
  name: 'TabPane',
  render: () => h('section', null, { default: () => ['pane'] } as never),
})

describe('default slot content', () => {
  let mounted: MountedRenderer | undefined

  afterEach(() => {
    mounted?.destroy()
    mounted = undefined
    tabs = undefined
    tabsRenders = 0
  })

  it('holds the rendered vnodes, so a component can read their instances', async () => {
    mounted = await mountRenderer({
      schema: {
        componentName: 'Page',
        id: 'page',
        children: [
          {
            componentName: 'Tabs',
            id: 'tabs',
            children: [
              { componentName: 'TabPane', id: 'a' },
              { componentName: 'TabPane', id: 'b' },
            ],
          },
        ],
      },
      components: { Tabs, TabPane },
    })
    await settle()
    await settle()
    expect(tabs!.panes).toHaveLength(2)
    expect(
      tabs!.panes.every(
        (pane) =>
          (pane as { $options?: { name?: string } })?.$options?.name ===
          'TabPane',
      ),
    ).toBe(true)
    // Settled: the panes did not change on every update
    expect(tabsRenders).toBeLessThan(5)
  })
})

/**
 * Like Element UI's Steps / Step, Carousel / CarouselItem and Tabs / TabPane:
 * reach their parent through `$parent` and (Vue 2) their children through
 * `$children`.
 */
type StepsVm = { steps: unknown[]; items: unknown[]; $children?: any[] }
const createdSteps: StepsVm[] = []
const Steps = Vue.defineComponent({
  name: 'Steps',
  data: () => ({ steps: [] as unknown[], items: [] as unknown[] }),
  created(this: any) {
    createdSteps.push(this)
  },
  mounted(this: any) {
    if (isVue2) {
      this.items = this.$children.filter((c: any) => c.$options.name === 'Step')
    }
  },
  render(this: any) {
    const content = this.$slots.default
    return h(
      'div',
      { class: 'steps' },
      {
        default: () =>
          typeof content === 'function' ? content() : (content ?? []),
      },
    )
  },
} as never)
const Step = Vue.defineComponent({
  name: 'Step',
  beforeCreate(this: any) {
    this.$parent.steps.push(this)
  },
  render() {
    return h('span', { class: 'step' }, { default: () => ['step'] } as never)
  },
} as never)

describe('nodes in the parent chain', () => {
  let mounted: MountedRenderer | undefined

  afterEach(() => {
    mounted?.destroy()
    mounted = undefined
    vi.restoreAllMocks()
  })

  for (const designMode of ['live', 'design'] as const) {
    it(`link a child component to its parent node through $parent and $children (${designMode})`, async () => {
      createdSteps.length = 0
      const error = vi.spyOn(console, 'error')
      mounted = await mountRenderer({
        designMode,
        components: { Steps, Step },
        schema: {
          componentName: 'Page',
          id: 'page',
          children: [
            {
              componentName: 'Steps',
              id: 'steps',
              children: [
                { componentName: 'Step', id: 'a' },
                { componentName: 'Step', id: 'b' },
              ],
            },
          ],
        },
      })
      const el = mounted.el.parentElement ?? mounted.el
      // Errors thrown in hooks are logged by both Vue versions
      expect(
        error.mock.calls.filter((args) => args.some((a) => a instanceof Error)),
      ).toEqual([])
      expect(el.querySelectorAll('.step')).toHaveLength(2)
      const [steps] = createdSteps
      expect(steps.steps).toHaveLength(2)
      if (isVue2) {
        expect(steps.items).toHaveLength(2)
        // `$parent.$children[index]` (Element UI's Step) finds the steps only
        expect(steps.$children!.map((c) => c.$options.name)).toEqual([
          'Step',
          'Step',
        ])
      }
    })
  }

  it('keep the children of host components named Leaf', async () => {
    let parentName: string | undefined
    const Inner = Vue.defineComponent({
      name: 'Inner',
      created(this: any) {
        parentName = this.$parent?.$options.name
      },
      render: () => h('i'),
    } as never)
    // An application component that happens to be called Leaf
    const HostLeaf = testComponent({
      name: 'Leaf',
      render: () => h('div', null, { default: () => [h(Inner)] }),
    })
    const { destroy } = await mountRender(() =>
      h('section', null, { default: () => [h(HostLeaf)] }),
    )
    expect(parentName).toBe('Leaf')
    destroy()
  })
})
