import type {
  ComponentInstance,
  Slots,
  VueAdapter,
  VueComponent,
} from '@cdlab996/lowcode-vue-core'
import { slotChildren } from '@cdlab996/lowcode-vue-core'
import type {
  Component,
  ComponentInternalInstance,
  ComponentPublicInstance,
  Directive,
  DirectiveArguments,
  Plugin,
  VNode,
} from 'vue'
import {
  createApp,
  createTextVNode,
  h as createVNode,
  defineComponent,
  Fragment,
  isVNode,
  markRaw,
  onBeforeMount,
  resolveDirective,
  Teleport,
  withDirectives,
} from 'vue'

const DIRECTIVE = /^v-([\w-]+)(?::(\w+))?((?:\.\w+)*)$/

/** Directives of the materials (`registerDirective`), by name. */
const registeredDirectives = new Map<string, Directive>()

/** Splits `v-name:arg.mod` keys off the props as directive arguments. */
function extractDirectives(props: Record<string, unknown>) {
  const directives: DirectiveArguments = []
  const names: string[] = []
  const rest: Record<string, unknown> = {}
  for (const [key, value] of Object.entries(props)) {
    const match = key.match(DIRECTIVE)
    if (!match) {
      rest[key] = value
      continue
    }
    // Registered ones first: `resolveDirective` warns when it finds nothing
    const directive =
      registeredDirectives.get(match[1]) ?? resolveDirective(match[1])
    if (!directive) continue
    const modifiers = Object.fromEntries(
      (match[3] || '')
        .split('.')
        .filter(Boolean)
        .map((m) => [m, true]),
    )
    directives.push([directive, value, match[2], modifiers])
    names.push(key)
  }
  return { directives, names, rest }
}

function h(
  type: string | VueComponent,
  props?: object | null,
  slots?: Slots,
): VNode {
  const { directives, names, rest } = extractDirectives(
    (props ?? {}) as Record<string, unknown>,
  )
  // Vue patches the directives of a vnode by index, as compiled templates
  // never change them: the old and the new vnode must carry the same ones.
  // A node that gains or loses a directive becomes another vnode instead.
  if (names.length) rest.key = `${String(rest.key ?? '')}|${names.join('|')}`
  let vnode: VNode
  if (type === Fragment) {
    vnode = createVNode(
      Fragment,
      { key: rest.key as string },
      slotChildren<VNode>(slots),
    )
  } else if (typeof type === 'string') {
    // Native elements have no slot outlets: every slot becomes children
    vnode = createVNode(type, rest, slotChildren<VNode>(slots))
  } else {
    vnode = createVNode(type as Component, rest, slots as never)
  }
  return directives.length ? withDirectives(vnode, directives) : vnode
}

function wrapTag(tag: string | VueComponent): VueComponent {
  return defineComponent({
    inheritAttrs: false,
    setup(_props, { attrs, slots }) {
      return () =>
        createVNode(
          tag as Component,
          { ...attrs },
          slotChildren<VNode>(slots as Slots),
        )
    },
  })
}

const PassThrough = defineComponent({
  name: 'PassThrough',
  setup(_props, { slots }) {
    return () => slots.default?.({})
  },
})

function internal(instance: ComponentInstance): ComponentInternalInstance {
  return (instance as unknown as ComponentPublicInstance).$
}

const functionalInstances = new WeakMap<
  ComponentInternalInstance,
  ComponentInstance
>()

/** What stands for the public instance a functional component does not have. */
function functionalInstance(
  component: ComponentInternalInstance,
): ComponentInstance {
  let instance = functionalInstances.get(component)
  if (!instance) {
    instance = markRaw({
      $: component,
      $refs: {},
      get $el() {
        return component.vnode.el as Node | null
      },
      get $parent() {
        let { parent } = component
        while (parent && !parent.proxy) parent = parent.parent
        return (parent?.proxy ?? null) as ComponentInstance | null
      },
    })
    functionalInstances.set(component, instance)
  }
  return instance
}

// DOM lookup for multi-root (fragment) components: walk the rendered tree.
function isUsableNode(node: unknown): node is Element | Text {
  if (!node || typeof node !== 'object' || !('nodeType' in node)) return false
  const { nodeType } = node as Node
  if (nodeType === 1) return true
  return nodeType === 3 && !!(node as Text).nodeValue
}

function collectFromVNode(vnode: VNode, target: (Element | Text)[]): void {
  if (vnode.component) {
    collectFromVNode(vnode.component.subTree, target)
  } else if (vnode.type === Fragment && Array.isArray(vnode.children)) {
    for (const child of vnode.children) {
      if (isVNode(child)) collectFromVNode(child, target)
    }
  } else if (isUsableNode(vnode.el)) {
    target.push(vnode.el)
  }
}

/** What the teleports below a vnode render, in their target or in place. */
function collectPortals(
  vnode: VNode,
  isOther: (id: number) => boolean,
  target: (Element | Text)[],
): void {
  const { component, suspense, children, type } = vnode
  if (component) {
    if (component.subTree && !isOther(component.uid)) {
      collectPortals(component.subTree, isOther, target)
    }
    return
  }
  if (suspense?.activeBranch) {
    collectPortals(suspense.activeBranch, isOther, target)
  }
  if (!Array.isArray(children)) return
  for (const child of children) {
    if (!isVNode(child)) continue
    if (type === Teleport) collectFromVNode(child, target)
    collectPortals(child, isOther, target)
  }
}

export const vue3Adapter: VueAdapter = {
  version: 3,
  h,
  text: (value) => createTextVNode(value),
  Fragment: Fragment as unknown as VueComponent,
  PassThrough,
  set: (target, key, value) => {
    ;(target as Record<string, unknown>)[key] = value
  },
  del: (target, key) => {
    delete (target as Record<string, unknown>)[key]
  },
  isComponent: (value) =>
    typeof value === 'function' ||
    (!!value &&
      typeof value === 'object' &&
      ('render' in value || 'setup' in value || 'template' in value)),
  normalizeComponent: (component) => component,
  wrapTag,
  registerDirective: (name, directive) => {
    registeredDirectives.set(name, directive as Directive)
  },
  modelOf: () => ({ prop: 'modelValue', event: 'update:modelValue' }),
  instanceProps(mounted, unmounted) {
    let current: ComponentInstance | null = null
    // The ref of a functional component is its element, not an instance
    const functional = ({ component }: VNode) => {
      if (component && !component.proxy) mounted(functionalInstance(component))
    }
    return {
      ref: (instance: ComponentInstance | Element | null) => {
        current = instance && '$' in instance ? instance : null
        if (current) mounted(current)
      },
      onVnodeMounted: functional,
      onVnodeUpdated: (vnode: VNode) => {
        if (current) mounted(current)
        else functional(vnode)
      },
      onVnodeUnmounted: unmounted,
    }
  },
  refsOf(instance) {
    // A fresh instance shares a frozen empty object; give it its own
    const inst = internal(instance) as { refs: Record<string, unknown> }
    if (Object.isFrozen(inst.refs)) inst.refs = {}
    return inst.refs
  },
  onCreated: (callback) => onBeforeMount(callback),
  instanceId: (instance) => internal(instance).uid,
  isAlive: (instance) => !internal(instance).isUnmounted,
  domNodesOf(instance) {
    const nodes: (Element | Text)[] = []
    collectFromVNode(internal(instance).subTree, nodes)
    return nodes.length ? nodes : null
  },
  portalsOf(instance, isOther) {
    const nodes: (Element | Text)[] = []
    collectPortals(internal(instance).subTree, isOther, nodes)
    return nodes
  },
  mount(root, props, el, router) {
    const app = createApp(root as Component, props)
    if (router) app.use(router.raw as Plugin)
    app.mount(el)
    return { unmount: () => app.unmount() }
  },
}
