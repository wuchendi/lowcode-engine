import { afterEach, describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import type { MountedRenderer } from '../helpers/mount-renderer'
import {
  h,
  mountRenderer,
  testComponent,
  testDesign,
  testNode,
} from '../helpers/mount-renderer'

const expr = (value: string) => ({ type: 'JSExpression', value })

describe('the canvas', () => {
  let mounted: MountedRenderer | undefined

  afterEach(() => {
    mounted?.destroy()
    mounted = undefined
  })

  it('gets the instance of a root without a component', async () => {
    const onInstance = vi.fn()
    mounted = await mountRenderer({
      schema: { componentName: 'Page', id: 'page', children: [] },
      components: {},
      design: testDesign({}, onInstance),
    })

    const root = onInstance.mock.calls.find(([id]) => id === 'page')?.[1]
    expect(root?.$el).toBe(mounted.el)
    expect(mounted.el.className).toBe('lce-page')
  })

  it('gets an instance per loop item, and the refs of the items', async () => {
    const onInstance = vi.fn()
    const item = {
      componentName: 'span',
      id: 'item',
      loop: [1, 2, 3],
      props: { ref: 'items' },
      children: 'item',
    }
    mounted = await mountRenderer({
      schema: { componentName: 'Page', id: 'page', children: [item] },
      components: { span: 'span' },
      design: testDesign({ item: testNode(item) }, onInstance),
    })

    expect(mounted.el.querySelectorAll('span')).toHaveLength(3)
    const instances = onInstance.mock.calls
      .filter(([id, instance]) => id === 'item' && instance)
      .map(([, instance]) => instance)
    expect(new Set(instances).size).toBe(3)
    expect(mounted.scope.$refs.items).toHaveLength(3)
  })

  it('tells of an instance that is gone', async () => {
    const onInstance = vi.fn()
    const item = { componentName: 'span', id: 'item', children: 'item' }
    const node = testNode(item)
    mounted = await mountRenderer({
      schema: { componentName: 'Page', id: 'page', children: [item] },
      components: { span: 'span' },
      design: testDesign({ item: node }, onInstance),
    })
    onInstance.mockClear()

    node.change({ ...item, hidden: true })
    await mounted.flush()

    expect(mounted.el.querySelector('span')).toBeNull()
    expect(onInstance).toHaveBeenCalledWith('item', null)
  })

  it('shows the loop items of their condition, their refs without holes', async () => {
    mounted = await mountRenderer({
      schema: {
        componentName: 'Page',
        id: 'page',
        state: { shown: ['a'] },
        children: [
          {
            componentName: 'span',
            id: 'item',
            loop: ['a', 'b', 'c', 'd'],
            condition: expr('this.state.shown.includes(this.item)'),
            props: { ref: 'items' },
            children: [expr('this.item')],
          },
        ],
      },
      components: { span: 'span' },
    })
    const { el, scope } = mounted
    const refs = () =>
      Array.from(
        scope.$refs.items as ArrayLike<any>,
        (item) => (item?.$el ?? item)?.textContent,
      )
    const all = [...'abcd']
    const subsets = Array.from({ length: 16 }, (_, bits) =>
      all.filter((_item, i) => bits & (1 << i)),
    )
    for (const shown of subsets.flatMap((from) =>
      subsets.flatMap((to) => [from, to]),
    )) {
      scope.state.shown = shown
      await nextTick()
      expect(el.textContent).toBe(shown.join(''))
      expect(refs()).toEqual(shown)
    }
  })

  it('renders the changes of a node: a named slot removed', async () => {
    const slot = {
      type: 'JSSlot',
      value: [
        {
          componentName: 'span',
          id: 'header-content',
          props: { id: 'header-el' },
          children: 'header',
        },
      ],
    }
    const leaf = {
      componentName: 'WithSlot',
      id: 'leaf',
      props: { header: slot },
    }
    const node = testNode(leaf)
    const WithSlot = testComponent({
      name: 'WithSlot',
      render: ({ slots }) =>
        h(
          'div',
          { id: 'with-slot' },
          { default: () => slots.header?.({}) ?? [] },
        ),
    })
    mounted = await mountRenderer({
      schema: { componentName: 'Page', id: 'page', children: [leaf] },
      components: { WithSlot, span: 'span' },
      design: testDesign({ leaf: node }),
    })
    expect(mounted.el.querySelector('#header-el')).not.toBeNull()

    node.change({ ...leaf, props: {} })
    await mounted.flush()

    expect(mounted.el.querySelector('#with-slot')).not.toBeNull()
    expect(mounted.el.querySelector('#header-el')).toBeNull()
  })
})
