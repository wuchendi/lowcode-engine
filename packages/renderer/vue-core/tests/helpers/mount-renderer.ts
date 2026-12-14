import type { AppContext, Scope } from '@cdlab996/lowcode-renderer-core'
import { createDesignStore } from '@cdlab996/lowcode-renderer-core'
import type { IPublicTypeNpmInfo } from '@cdlab996/lowcode-types'
import type {
  DesignOptions,
  Slots,
  VueComponent,
} from '@cdlab996/lowcode-vue-core'
import {
  buildComponents,
  getAdapter,
  Renderer,
} from '@cdlab996/lowcode-vue-core'
import { defineComponent, nextTick, reactive } from 'vue'
import { vueReactivity } from '../../src/renderer/reactivity'

/**
 * Component map for tests: a string value is a native tag name
 * (e.g. `{ Button: 'button' }`), anything else is a Vue component.
 */
export type TestComponentsMap = Record<string, string | VueComponent>

export function buildTestComponents(
  componentsMap: TestComponentsMap,
): Record<string, VueComponent> {
  const map: Record<string, IPublicTypeNpmInfo | VueComponent> = {}
  for (const [name, value] of Object.entries(componentsMap)) {
    map[name] =
      typeof value === 'string'
        ? ({ package: value, componentName: value } as IPublicTypeNpmInfo)
        : value
  }
  return buildComponents({}, map)
}

/** `h` of the running Vue version (flat props, slot functions). */
export function h(
  type: string | VueComponent,
  props?: Record<string, unknown> | null,
  slots?: Slots,
) {
  return getAdapter().h(type, props, slots)
}

/**
 * A test component that works on both Vue versions: `render` receives the
 * props, slots, attrs and emit of the instance.
 */
export function testComponent(options: {
  name?: string
  props?: string[]
  model?: { prop: string; event: string }
  render: (ctx: {
    props: Record<string, any>
    slots: Slots
    attrs: Record<string, unknown>
    emit: (event: string, ...args: unknown[]) => void
  }) => object | null
}): VueComponent {
  return defineComponent({
    name: options.name,
    props: options.props ?? [],
    model: options.model,
    setup(props, { slots, attrs, emit }) {
      return () =>
        options.render({
          props: props as Record<string, any>,
          slots: slots as Slots,
          attrs: attrs as Record<string, unknown>,
          emit: emit as (event: string, ...args: unknown[]) => void,
        })
    },
  } as never) as VueComponent
}

export interface MountRendererOptions {
  schema: Record<string, unknown>
  components?: TestComponentsMap
  /** The props of a block or component root. */
  props?: Record<string, unknown>
  /** The app context; the locale is `zh-CN` by default. */
  app?: Partial<AppContext>
  design?: DesignOptions
}

export interface MountedRenderer {
  /** Root element rendered by the renderer. */
  readonly el: HTMLElement
  /** `this` of the schema's code. */
  readonly scope: Scope
  html: () => string
  flush: () => Promise<void>
  destroy: () => void
}

const CAPTURE = '__captureScope'

/** The schema with a `constructor` that hands its scope to the test first. */
function capturingScope(schema: Record<string, unknown>) {
  const lifeCycles = (schema.lifeCycles ?? {}) as Record<string, unknown>
  const own = (lifeCycles.constructor as { value?: string } | undefined)?.value
  const value = `function () { this.utils.${CAPTURE}(this)${
    own ? `; return (${own}).apply(this, arguments)` : ''
  } }`
  return {
    ...schema,
    lifeCycles: { ...lifeCycles, constructor: { type: 'JSFunction', value } },
  }
}

/** Mounts `Renderer` into a fresh element attached to `document.body`. */
export async function mountRenderer(
  options: MountRendererOptions,
): Promise<MountedRenderer> {
  const { components = {}, app, schema, ...props } = options
  let scope: Scope | undefined
  const container = document.createElement('div')
  const host = document.createElement('div')
  container.appendChild(host)
  document.body.appendChild(container)

  const mounted = getAdapter().mount(
    Renderer as VueComponent,
    {
      ...props,
      schema: capturingScope(schema),
      components: buildTestComponents(components),
      app: {
        locale: () => 'zh-CN',
        ...app,
        utils: {
          ...app?.utils,
          [CAPTURE]: (s: Scope) => {
            scope = s
          },
        },
      },
    },
    host,
  )
  await nextTick()

  // Vue 2 replaces the host element, Vue 3 renders inside it
  const root = () =>
    (container.firstElementChild === host
      ? host.firstElementChild
      : container.firstElementChild) as HTMLElement

  return {
    get el() {
      return root()
    },
    get scope() {
      if (!scope) throw new Error('the renderer created no scope')
      return scope
    },
    html: () => root()?.outerHTML ?? '',
    flush: () => nextTick(),
    destroy: () => {
      mounted.unmount()
      container.remove()
    },
  }
}

/** Flushes pending promises and the next render. */
export async function settle(): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 0))
  await nextTick()
}

export interface MountedParent<T> {
  /** Reactive props of the renderer; assign to update them. */
  state: T
  el: () => HTMLElement
  destroy: () => void
}

/**
 * Mounts a parent that renders `Renderer` with the props in a reactive
 * `state`, so tests can change props after mount. Every key a test changes
 * must be present in `initial` (Vue 2 reactivity).
 */
export function mountWithState<T extends Record<string, unknown>>(
  initial: T,
  components: TestComponentsMap = { div: 'div' },
): MountedParent<T> {
  const container = document.createElement('div')
  const host = document.createElement('div')
  container.appendChild(host)
  document.body.appendChild(container)
  const state = reactive({ ...initial }) as T
  const built = buildTestComponents(components)
  const appContext = { locale: () => 'zh-CN' }
  const Parent = defineComponent({
    setup() {
      return () =>
        getAdapter().h(Renderer as VueComponent, {
          app: appContext,
          ...state,
          components: built,
        })
    },
  })
  const app = getAdapter().mount(Parent as VueComponent, {}, host)
  const root = () =>
    (container.firstElementChild === host
      ? host.firstElementChild
      : container.firstElementChild) as HTMLElement
  return {
    state,
    el: root,
    destroy: () => {
      app.unmount()
      container.remove()
    },
  }
}

/** Mounts a root component whose render function is `render`. */
export async function mountRender(render: () => object | null) {
  const container = document.createElement('div')
  const host = document.createElement('div')
  container.appendChild(host)
  document.body.appendChild(container)
  const app = getAdapter().mount(testComponent({ render }), {}, host)
  await nextTick()
  const el = (
    container.firstElementChild === host
      ? host.firstElementChild
      : container.firstElementChild
  ) as HTMLElement
  return {
    el,
    destroy: () => {
      app.unmount()
      container.remove()
    },
  }
}

/** A designer node as the canvas reads it, for tests. */
export interface TestNode {
  id: string
  isLocked?: boolean
  parent?: TestNode | null
  componentMeta?: object
  export(): Record<string, unknown>
  isContainer(): boolean
  onPropChange(listener: () => void): () => void
  onChildrenChange(listener: () => void): () => void
}

/**
 * A node of the canvas exporting `schema`; `change` replaces its schema
 * and tells the canvas, as a prop change of the designer does.
 */
export function testNode(
  schema: Record<string, unknown>,
  options: { container?: boolean; locked?: boolean; meta?: object } = {},
) {
  const listeners = new Set<() => void>()
  const node: TestNode & { change(next: Record<string, unknown>): void } = {
    id: schema.id as string,
    isLocked: !!options.locked,
    parent: null,
    componentMeta: options.meta && {
      getMetadata: () => ({ configure: { component: options.meta } }),
    },
    export: () => schema,
    isContainer: () => !!options.container,
    onPropChange(listener) {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    onChildrenChange(listener) {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    change(next) {
      schema = next
      for (const listener of [...listeners]) listener()
    },
  }
  return node
}

/**
 * Design options over test nodes (by id); `onInstance` records the
 * instances the canvas gets.
 */
export function testDesign(
  nodes: Record<string, TestNode>,
  onInstance: DesignOptions['onInstance'] = () => {},
): DesignOptions {
  return {
    store: createDesignStore(
      vueReactivity(),
      (node) => (node as unknown as TestNode).export() as never,
    ),
    nodeOf: (id) => (nodes[id] ?? null) as never,
    onInstance,
  }
}
