import { afterEach, describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import { getAdapter } from '../../src'
import type { MountedRenderer } from '../helpers/mount-renderer'
import { h, mountRenderer, testComponent } from '../helpers/mount-renderer'

type PropChangeListener = (info: {
  key: string
  prop: { path: string[] }
  newValue: unknown
  oldValue?: unknown
}) => void

function createNodeStub(schema: Record<string, unknown>) {
  const listeners: PropChangeListener[] = []
  const node = {
    isLocked: false,
    export: () => schema,
    getProp: () => null,
    getPropValue: () => undefined,
    isContainer: () => false,
    onChildrenChange: () => () => {},
    onPropChange: (listener: PropChangeListener) => {
      listeners.push(listener)
      return () => {}
    },
  }
  const emit = (key: string, newValue: unknown, oldValue?: unknown) => {
    for (const listener of listeners) {
      listener({ key, prop: { path: [key] }, newValue, oldValue })
    }
  }
  return { node, listeners, emit }
}

function internalAttrs(root: HTMLElement): string[] {
  return Array.from(root.querySelectorAll('*')).flatMap((el) =>
    el
      .getAttributeNames()
      .filter((name) => name.startsWith('___') && name.endsWith('___')),
  )
}

describe('unified leaf', () => {
  let mounted: MountedRenderer | undefined

  afterEach(() => {
    mounted?.destroy()
    mounted = undefined
  })

  it('keys loop items and reports refs per item in design mode', async () => {
    const onCompGetCtx = vi.fn()
    mounted = await mountRenderer({
      schema: {
        componentName: 'Page',
        id: 'page',
        children: [
          {
            componentName: 'span',
            id: 'item',
            loop: [1, 2, 3],
            props: { ref: 'items' },
            children: 'item',
          },
        ],
      },
      components: { span: 'span' },
      designMode: 'design',
      onCompGetCtx,
    })

    expect(mounted.el.querySelectorAll('span')).toHaveLength(3)

    const itemCalls = onCompGetCtx.mock.calls.filter(
      ([schema]) => schema.id === 'item',
    )
    expect(itemCalls).toHaveLength(3)
    expect(new Set(itemCalls.map(([, inst]) => inst)).size).toBe(3)

    expect(getAdapter().refsOf(mounted.scope).items).toHaveLength(3)
  })

  it('shows the loop items of its condition, their refs without holes', async () => {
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
            condition: {
              type: 'JSExpression',
              value: 'this.shown.includes(this.item)',
            },
            props: { ref: 'items' },
            children: [{ type: 'JSExpression', value: 'this.item' }],
          },
        ],
      } as never,
      components: { span: 'span' },
    })
    const { el, scope } = mounted
    const refs = () =>
      Array.from(
        getAdapter().refsOf(scope).items as ArrayLike<any>,
        (item) => (item?.$el ?? item)?.textContent,
      )
    const all = [...'abcd']
    const subsets = Array.from({ length: 16 }, (_, bits) =>
      all.filter((_item, i) => bits & (1 << i)),
    )
    for (const shown of subsets.flatMap((from) =>
      subsets.flatMap((to) => [from, to]),
    )) {
      scope.shown = shown
      await nextTick()
      expect(el.textContent).toBe(shown.join(''))
      expect(refs()).toEqual(shown)
    }
  })

  it('removes a named slot when its JSSlot prop is removed', async () => {
    const slotValue = {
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
    const leafSchema = {
      componentName: 'WithSlot',
      id: 'leaf',
      props: { header: slotValue },
    }
    const { node, emit } = createNodeStub(leafSchema)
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
      schema: { componentName: 'Page', id: 'page', children: [leafSchema] },
      components: { WithSlot, span: 'span' },
      designMode: 'design',
      getNode: ((id: string) => (id === 'leaf' ? node : null)) as never,
    })
    expect(mounted.el.querySelector('#header-el')).not.toBeNull()

    emit('header', undefined, slotValue)
    await mounted.flush()

    expect(mounted.el.querySelector('#with-slot')).not.toBeNull()
    expect(mounted.el.querySelector('#header-el')).toBeNull()
    expect(
      mounted.el.querySelector('#with-slot')?.getAttributeNames(),
    ).not.toContain('header')
  })

  it('applies designer keys without leaking them into the DOM', async () => {
    const leafSchema = {
      componentName: 'div',
      id: 'leaf',
      props: { id: 'leaf-el' },
      children: 'leaf',
    }
    const { node, emit } = createNodeStub(leafSchema)
    const current = await mountRenderer({
      schema: { componentName: 'Page', id: 'page', children: [leafSchema] },
      components: { div: 'div' },
      designMode: 'design',
      getNode: ((id: string) => (id === 'leaf' ? node : null)) as never,
    })
    mounted = current
    const count = () => current.el.querySelectorAll('#leaf-el').length
    expect(count()).toBe(1)

    emit('___hidden___', true)
    await mounted.flush()
    expect(count()).toBe(0)

    emit('___hidden___', false)
    await mounted.flush()
    expect(count()).toBe(1)
    expect(internalAttrs(mounted.el)).toEqual([])

    emit('___condition___', false)
    await mounted.flush()
    expect(count()).toBe(0)

    emit('___condition___', true)
    await mounted.flush()
    expect(count()).toBe(1)
    expect(internalAttrs(mounted.el)).toEqual([])

    // Without a value, no condition
    for (const none of [null, undefined]) {
      emit('___condition___', false)
      await mounted.flush()
      expect(count()).toBe(0)
      emit('___condition___', none)
      await mounted.flush()
      expect(count()).toBe(1)
    }

    emit('___loop___', [1, 2])
    await mounted.flush()
    expect(count()).toBe(2)
    expect(internalAttrs(mounted.el)).toEqual([])
  })

  it('shows the node children again when the children prop is cleared', async () => {
    const leafSchema = {
      componentName: 'div',
      id: 'leaf',
      props: { id: 'leaf-el' },
      children: ['node'],
    }
    const { node, emit } = createNodeStub(leafSchema)
    mounted = await mountRenderer({
      schema: { componentName: 'Page', id: 'page', children: [leafSchema] },
      components: { div: 'div' },
      designMode: 'design',
      getNode: ((id: string) => (id === 'leaf' ? node : null)) as never,
    })
    const text = () => mounted!.el.querySelector('#leaf-el')!.textContent
    for (const none of [null, undefined]) {
      emit('children', 'prop')
      await mounted.flush()
      expect(text()).toBe('prop')
      emit('children', none)
      await mounted.flush()
      expect(text()).toBe('node')
    }
  })
})
