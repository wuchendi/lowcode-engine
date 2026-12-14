import { effect } from '@vue/reactivity'
import { describe, expect, it } from 'vitest'
import type { DesignNode } from '../src'
import { createDesignStore, vueReactivity } from '../src'

function fakeNode(id: string) {
  const props: Array<() => void> = []
  const children: Array<() => void> = []
  const listen = (list: Array<() => void>) => (listener: () => void) => {
    list.push(listener)
    return () => list.splice(list.indexOf(listener), 1)
  }
  let title = 'a'
  const node: DesignNode = {
    id,
    onPropChange: listen(props),
    onChildrenChange: listen(children),
  }
  return {
    node,
    listeners: () => props.length + children.length,
    setTitle(value: string) {
      title = value
      props.forEach((listener) => listener())
    },
    schema: () => ({ id, componentName: 'X', props: { title } }),
  }
}

describe('createDesignStore', () => {
  it('follows the changes of a node', () => {
    const { node, listeners, setTitle, schema } = fakeNode('n')
    const store = createDesignStore(vueReactivity, schema)
    const seen: unknown[] = []
    effect(() => seen.push(store.schemaOf(node).props?.title))
    setTitle('b')
    expect(seen).toEqual(['a', 'b'])
    expect(store.schemaOf(node)).toBe(store.schemaOf(node))

    store.dispose()
    expect(listeners()).toBe(0)
  })
})
