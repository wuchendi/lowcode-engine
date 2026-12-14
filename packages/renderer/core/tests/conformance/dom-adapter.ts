/**
 * The smallest renderer on the runtime: plain DOM, the whole page rendered
 * again on a change. It checks that the runtime is enough to render the
 * fixtures; the framework adapters run the same fixtures.
 */
import { nextTick, queueJob } from '@cdlab996/lowcode-shared'
import { ReactiveEffect } from '@vue/reactivity'
import type { NodeData, NodeSchema, Scope, Slot } from '../../src'
import {
  createRoot,
  evaluateNode,
  instancesOf,
  isNativeTag,
  isNodeChild,
  rootClassOf,
  slotScope,
  textOf,
  vueReactivity,
} from '../../src'
import type { Fixture, SlotContent, StubContent, StubElement } from './fixtures'
import { stubs } from './fixtures'
import type { Mounted } from './run'

type Content = (...args: unknown[]) => Node[]

const isSlotContent = (value: unknown): value is SlotContent =>
  !!value && typeof value === 'object' && 'slot' in value

function element(
  tag: string,
  props: Record<string, unknown>,
  children: Node[],
): Element {
  const el = document.createElement(tag)
  for (const [key, value] of Object.entries(props)) {
    if (value == null || value === false) continue
    if (/^on[A-Z]/.test(key) && typeof value === 'function') {
      el.addEventListener(key.slice(2).toLowerCase(), value as () => void)
    } else if (key === 'style' && typeof value === 'object') {
      Object.assign((el as HTMLElement).style, value)
    } else {
      el.setAttribute(
        key === 'className' ? 'class' : key,
        value === true ? '' : String(value),
      )
    }
  }
  el.append(...children)
  return el
}

function stubElement(
  tree: StubContent,
  slots: Record<string, Content>,
): Node[] {
  if (typeof tree === 'string') return [document.createTextNode(tree)]
  if (isSlotContent(tree)) return slots[tree.slot]?.(...tree.args) ?? []
  if (tree instanceof Node) return [tree]
  if (Array.isArray(tree)) return tree
  const { tag, attrs = {}, on = {}, children = [] } = tree as StubElement
  const handlers = Object.fromEntries(
    Object.entries(on).map(([event, handler]) => [
      `on${event[0].toUpperCase()}${event.slice(1)}`,
      handler,
    ]),
  )
  return [
    element(
      tag,
      { ...attrs, ...handlers },
      children.flatMap((child) => stubElement(child, slots)),
    ),
  ]
}

function renderChildren(children: NodeData[], scope: Scope): Node[] {
  return children.flatMap((child) => {
    const text = textOf(child, scope)
    if (text !== null) return [document.createTextNode(text)]
    if (!isNodeChild(child)) return []
    return instancesOf(child, scope).flatMap((instance) =>
      renderNode(child, instance.scope),
    )
  })
}

const slotFunction =
  (slot: Slot): Content =>
  (...args) =>
    renderChildren(slot.children, slotScope(slot, args))

function renderNode(schema: NodeSchema, scope: Scope, isRoot = false): Node[] {
  const node = evaluateNode(schema, scope, slotFunction)
  const content: Record<string, Content> = {
    default: () => renderChildren(node.children, scope),
  }
  for (const [name, slot] of Object.entries(node.slots)) {
    content[name] = slotFunction(slot)
  }
  if (schema.componentName === 'Fragment') return content.default()

  const stub = stubs[schema.componentName]
  if (stub) {
    return stubElement(
      stub.render({
        props: node.props,
        slot: (slot, ...args) => ({ slot, args }),
        emit: (event, ...args) => {
          const handler =
            node.props[`on${event[0].toUpperCase()}${event.slice(1)}`]
          if (typeof handler === 'function') handler(...args)
        },
      }),
      content,
    )
  }
  if (isRoot) {
    const className = [rootClassOf(schema), node.props.className].filter(
      Boolean,
    )
    return [
      element(
        'div',
        { style: node.props.style, className: className.join(' ') },
        content.default(),
      ),
    ]
  }
  if (isNativeTag(schema.componentName)) {
    return [element(schema.componentName, node.props, content.default())]
  }
  return [
    element('div', {}, [
      document.createTextNode(`component not found: ${schema.componentName}`),
      ...content.default(),
    ]),
  ]
}

export function mountDom(fixture: Fixture): Mounted {
  const container = document.createElement('div')
  document.body.appendChild(container)
  const root = createRoot(fixture.schema, {
    app: { locale: () => 'zh-CN', messages: fixture.messages },
    reactivity: vueReactivity,
  })
  const render = new ReactiveEffect(() => {
    container.replaceChildren(
      ...renderNode(fixture.schema as NodeSchema, root.scope, true),
    )
  })
  render.scheduler = () => queueJob(() => render.run())
  render.run()
  return {
    container,
    flush: () => nextTick(),
    unmount() {
      render.stop()
      root.dispose()
      container.remove()
    },
  }
}
