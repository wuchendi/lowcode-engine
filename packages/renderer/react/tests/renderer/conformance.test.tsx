import { nextTick } from '@cdlab996/lowcode-shared'
import type { ReactNode } from 'react'
import { act, createElement } from 'react'
import { createRoot } from 'react-dom/client'
import type {
  SlotContent,
  Stub,
  StubContent,
} from '../../../core/tests/conformance/fixtures'
import { stubs } from '../../../core/tests/conformance/fixtures'
import { runConformance } from '../../../core/tests/conformance/run'
import { Renderer } from '../../src/runtime'

const handlerKey = (event: string) =>
  `on${event[0].toUpperCase()}${event.slice(1)}`

const isSlotContent = (value: unknown): value is SlotContent =>
  !!value && typeof value === 'object' && 'slot' in value

function toReact(content: StubContent, props: Record<string, any>): ReactNode {
  if (typeof content === 'string') return content
  if (isSlotContent(content)) {
    const slot =
      content.slot === 'default' ? props.children : props[content.slot]
    return typeof slot === 'function' ? slot(...content.args) : slot
  }
  if (!content || typeof content !== 'object' || !('tag' in content)) {
    return content as ReactNode
  }
  const { tag, attrs = {}, on = {}, children = [] } = content
  const { class: className, ...rest } = attrs
  const handlers = Object.fromEntries(
    Object.entries(on).map(([event, handler]) => [handlerKey(event), handler]),
  )
  return createElement(
    tag,
    { className, ...rest, ...handlers },
    ...children.map((child) => toReact(child, props)),
  )
}

const stubComponent = (stub: Stub) =>
  function StubComponent(props: Record<string, any>) {
    return toReact(
      stub.render({
        props,
        slot: (slot, ...args) => ({ slot, args }),
        emit: (event, ...args) => props[handlerKey(event)]?.(...args),
      }),
      props,
    )
  }

const components = Object.fromEntries(
  Object.entries(stubs).map(([name, stub]) => [name, stubComponent(stub)]),
)

runConformance('React', async (fixture) => {
  const container = document.createElement('div')
  document.body.appendChild(container)
  const reactRoot = createRoot(container)
  await act(async () => {
    reactRoot.render(
      <Renderer
        schema={fixture.schema}
        components={components}
        app={{ locale: () => 'zh-CN', messages: fixture.messages }}
      />,
    )
  })
  return {
    container,
    flush: () =>
      act(async () => {
        await nextTick()
      }),
    unmount() {
      act(() => reactRoot.unmount())
      container.remove()
    },
  }
})
