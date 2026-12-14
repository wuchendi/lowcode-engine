import type { VueComponent } from '@cdlab996/lowcode-vue-core'
import { getAdapter, Renderer } from '@cdlab996/lowcode-vue-core'
import { defineComponent, nextTick, version } from 'vue'
import type {
  SlotContent,
  Stub,
  StubContent,
} from '../../../core/tests/conformance/fixtures'
import { stubs } from '../../../core/tests/conformance/fixtures'
import { runConformance } from '../../../core/tests/conformance/run'

const isSlotContent = (value: unknown): value is SlotContent =>
  !!value && typeof value === 'object' && 'slot' in value

type Slots = Record<string, ((...args: unknown[]) => unknown) | undefined>

function toVNodes(content: StubContent, slots: Slots): unknown[] {
  const { h, text } = getAdapter()
  if (typeof content === 'string') return [text(content)]
  if (isSlotContent(content)) {
    const slot = slots[content.slot]
    return ([] as unknown[]).concat(slot?.(...content.args) ?? [])
  }
  if (Array.isArray(content)) return content
  if (!content || typeof content !== 'object' || !('tag' in content)) {
    return [content]
  }
  const { tag, attrs = {}, on = {}, children = [] } = content
  const handlers = Object.fromEntries(
    Object.entries(on).map(([event, handler]) => [
      `on${event[0].toUpperCase()}${event.slice(1)}`,
      handler,
    ]),
  )
  return [
    h(
      tag,
      { ...attrs, ...handlers },
      {
        default: () =>
          children.flatMap((child) => toVNodes(child, slots)) as object[],
      },
    ),
  ]
}

const stubComponent = (name: string, stub: Stub) =>
  defineComponent({
    name,
    props: stub.props,
    setup(props, { slots, emit }) {
      return () =>
        toVNodes(
          stub.render({
            props,
            slot: (slot, ...args) => ({ slot, args }),
            emit: (event, ...args) => emit(event, ...args),
          }),
          slots as Slots,
        )[0]
    },
  } as never) as VueComponent

const components = Object.fromEntries(
  Object.entries(stubs).map(([name, stub]) => [
    name,
    stubComponent(name, stub),
  ]),
)

runConformance(`Vue ${version[0]}`, async (fixture) => {
  const container = document.createElement('div')
  const host = document.createElement('div')
  container.appendChild(host)
  document.body.appendChild(container)
  const app = getAdapter().mount(
    Renderer,
    {
      schema: fixture.schema,
      components,
      app: { locale: () => 'zh-CN', messages: fixture.messages },
    },
    host,
  )
  await nextTick()
  return {
    // Vue 2 replaces the host element, Vue 3 renders inside it
    container: host.isConnected ? host : container,
    flush: async () => {
      await new Promise((resolve) => setTimeout(resolve, 0))
      await nextTick()
    },
    unmount() {
      app.unmount()
      container.remove()
    },
  }
})
