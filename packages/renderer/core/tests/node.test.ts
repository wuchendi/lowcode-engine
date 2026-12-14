import { effect } from '@vue/reactivity'
import { describe, expect, it, vi } from 'vitest'
import type { NodeSchema, Scope, Slot } from '../src'
import {
  childScope,
  createRoot,
  evaluateNode,
  instancesOf,
  loopPathOf,
  slotScope,
  textOf,
  vueReactivity,
} from '../src'

const expr = (value: string) => ({ type: 'JSExpression', value })
const fn = (value: string) => ({ type: 'JSFunction', value })

function scopeOf(state: Record<string, unknown> = {}) {
  return createRoot(
    { state },
    {
      app: {
        locale: () => 'en-US',
        messages: { 'en-US': { hi: 'Hi {name}' } },
      },
      reactivity: vueReactivity,
    },
  ).scope
}

const makeSlot = (slot: Slot) => ({ slot })

describe('instancesOf', () => {
  it('shows a node once, by its condition', () => {
    const scope = scopeOf({ on: false })
    const node = (condition: unknown): NodeSchema => ({
      id: 'n',
      componentName: 'div',
      condition,
    })
    expect(instancesOf(node(undefined), scope)).toEqual([{ key: 'n', scope }])
    expect(instancesOf(node(null), scope)).toHaveLength(1)
    expect(instancesOf(node(false), scope)).toHaveLength(0)
    expect(instancesOf(node(expr('this.state.on')), scope)).toHaveLength(0)
    expect(instancesOf(node(expr('!this.state.on')), scope)).toHaveLength(1)
  })

  it('shows a node per loop item whose condition holds', () => {
    const scope = scopeOf({ list: ['a', 'b', 'c'] })
    const instances = instancesOf(
      {
        id: 'n',
        componentName: 'div',
        loop: expr('this.state.list'),
        loopArgs: ['row', null],
        condition: expr("row !== 'b'"),
      },
      scope,
    )
    expect(instances.map((i) => i.key)).toEqual(['n-0', 'n-2'])
    expect(instances.map((i) => [i.scope.row, i.scope.index])).toEqual([
      ['a', 0],
      ['c', 2],
    ])
    expect(instances[1].scope.state).toBe(scope.state)
    expect(loopPathOf(instances[1].scope)).toEqual([2])
  })

  it('shows a node once for a falsy literal loop', () => {
    const scope = scopeOf()
    for (const loop of [0, false, '', null, undefined]) {
      expect(instancesOf({ componentName: 'div', loop }, scope)).toHaveLength(1)
    }
  })

  it('shows nothing for a loop that is no array', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const scope = scopeOf()
    expect(instancesOf({ componentName: 'div', loop: 1 }, scope)).toEqual([])
    expect(
      instancesOf({ componentName: 'div', loop: expr('undefined') }, scope),
    ).toEqual([])
    expect(warn).toHaveBeenCalledTimes(1)
    warn.mockRestore()
  })

  it('keeps the scope of an item while its value stays', () => {
    const scope = scopeOf({ list: ['a', 'b'] })
    const node: NodeSchema = {
      componentName: 'div',
      loop: expr('this.state.list'),
    }
    const [a, b] = instancesOf(node, scope)
    scope.state.list = ['a', 'c']
    const [a2, c] = instancesOf(node, scope)
    expect(a2.scope).toBe(a.scope)
    expect(c.scope).not.toBe(b.scope)
    expect(c.scope.item).toBe('c')
  })

  it('nests the loop paths', () => {
    const scope = scopeOf()
    const outer = instancesOf({ componentName: 'div', loop: [1, 2] }, scope)[1]
    const inner = instancesOf(
      { componentName: 'div', loop: [3] },
      outer.scope,
    )[0]
    expect(loopPathOf(inner.scope)).toEqual([1, 0])
    expect(inner.scope.item).toBe(3)
    expect(loopPathOf(scope)).toBeUndefined()
  })
})

describe('textOf', () => {
  it('reads text, expressions and i18n values', () => {
    const scope = scopeOf({ name: 'Ada', obj: { a: 1 } })
    expect(textOf(' a  b ', scope)).toBe(' a  b ')
    expect(textOf(expr('this.state.name'), scope)).toBe('Ada')
    expect(textOf(expr('this.state.obj'), scope)).toBe('{\n  "a": 1\n}')
    expect(textOf(expr('null'), scope)).toBe('')
    expect(
      textOf({ type: 'i18n', key: 'hi', params: { name: 'B' } }, scope),
    ).toBe('Hi B')
    expect(textOf({ componentName: 'div' }, scope)).toBeNull()
  })
})

describe('evaluateNode', () => {
  it('evaluates props, skipping keys with a __ prefix', () => {
    const scope = scopeOf({ title: 'T' })
    const { props } = evaluateNode(
      {
        componentName: 'X',
        props: {
          title: expr('this.state.title'),
          label: {
            type: 'i18n',
            key: 'hi',
            params: { name: expr('this.state.title') },
          },
          raw: ' kept ',
          nested: { list: [expr('1 + 1'), { __private: 1, a: null }] },
        },
      },
      scope,
      makeSlot,
    )
    expect(props).toEqual({
      title: 'T',
      label: 'Hi T',
      raw: ' kept ',
      nested: { list: [2, { a: null }] },
    })
  })

  it('binds functions to the loop scope', () => {
    const scope = scopeOf({ picked: null })
    const [item] = instancesOf({ componentName: 'X', loop: ['a'] }, scope)
    const { props } = evaluateNode(
      {
        componentName: 'X',
        props: {
          onClick: fn('function () { this.setState({ picked: this.item }) }'),
        },
      },
      item.scope,
      makeSlot,
    )
    ;(props.onClick as () => void)()
    expect(scope.state.picked).toBe('a')
  })

  it('evaluates a function once per scope', () => {
    const scope = scopeOf()
    const node: NodeSchema = {
      componentName: 'X',
      props: { onClick: fn('function () {}'), style: { a: 1 } },
    }
    const first = evaluateNode(node, scope, makeSlot).props
    const second = evaluateNode(node, scope, makeSlot).props
    expect(second.onClick).toBe(first.onClick)
    const other = evaluateNode(node, childScope(scope, {}), makeSlot).props
    expect(other.onClick).not.toBe(first.onClick)
  })

  it('splits slots, content and the ref', () => {
    const scope = scopeOf({ name: 'r' })
    const node = evaluateNode(
      {
        componentName: 'X',
        props: {
          header: {
            type: 'JSSlot',
            params: ['label'],
            value: [{ componentName: 'b' }],
          },
          footer: { type: 'JSSlot', value: null },
          columns: [{ render: { type: 'JSSlot', value: 'cell' } }],
          ref: expr('this.state.name'),
        },
        children: ['a', null, { componentName: 'i' }],
      },
      scope,
      makeSlot,
    )
    expect(Object.keys(node.slots)).toEqual(['header'])
    expect(node.slots.header).toEqual({
      params: ['label'],
      children: [{ componentName: 'b' }],
      scope,
      source: expect.objectContaining({ type: 'JSSlot' }),
    })
    expect(node.props).toEqual({
      columns: [
        {
          render: {
            slot: {
              params: [],
              children: ['cell'],
              scope,
              source: expect.objectContaining({ type: 'JSSlot' }),
            },
          },
        },
      ],
    })
    expect(node.children).toEqual(['a', { componentName: 'i' }])
    expect(node.ref).toBe('r')
  })

  it('takes the content from the children prop or slot', () => {
    const scope = scopeOf()
    expect(
      evaluateNode(
        { componentName: 'X', props: { children: 'text' }, children: ['x'] },
        scope,
        makeSlot,
      ).children,
    ).toEqual(['text'])

    const render = () => null
    const fromFunction = evaluateNode(
      { componentName: 'X', props: { children: render, extra: null } },
      scope,
      makeSlot,
    )
    expect(fromFunction.props).toEqual({ children: render, extra: null })

    const fromSlot = evaluateNode(
      {
        componentName: 'X',
        props: { children: { type: 'JSSlot', value: ['slot'] } },
        children: ['x'],
      },
      scope,
      makeSlot,
    )
    expect(fromSlot.children).toEqual([])
    expect(fromSlot.slots.default.children).toEqual(['slot'])
  })

  it('takes the string text of a Text as its content', () => {
    const scope = scopeOf({ n: 1 })
    const text = (props: Record<string, unknown>, children?: string) =>
      evaluateNode({ componentName: 'Text', props, children }, scope, makeSlot)
    expect(text({ text: 'hi' }).children).toEqual(['hi'])
    expect(text({ text: 'hi' }, 'other').children).toEqual(['hi'])
    expect(text({ text: expr('this.state.n') }).children).toEqual([])
    expect(text({ text: 'hi' }).props).toEqual({ text: 'hi' })
  })

  it('gives slot arguments to the slot scope', () => {
    const scope = scopeOf()
    const slot: Slot = { params: ['row', 'i'], children: [], scope, source: {} }
    const inner = slotScope(slot, ['r', 1])
    expect([inner.row, inner.i]).toEqual(['r', 1])
    expect(childScope(scope, { state: 'shadowed' }).state).toBe('shadowed')
  })

  it('subscribes an evaluation to the fields it reads only', () => {
    const scope = scopeOf({ a: 1, b: 1 })
    const runs = { a: 0, b: 0 }
    const evaluate = (key: 'a' | 'b') =>
      effect(() => {
        runs[key]++
        evaluateNode(
          { componentName: 'X', props: { v: expr(`this.state.${key}`) } },
          scope as Scope,
          makeSlot,
        )
      })
    evaluate('a')
    evaluate('b')
    scope.setState({ a: 2 })
    expect(runs).toEqual({ a: 2, b: 1 })
  })
})
