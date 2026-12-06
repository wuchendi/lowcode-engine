import {
  fileClassNameOf,
  HTML_CONTENT,
  htmlContentProps,
  isNodeSchemaLike,
  loopArgsOf,
  splitNodeSchema,
} from '@cdlab996/lowcode-protocol'
import type { ComponentResolver, ResolvedComponent } from '../components'
import { BOUND_HANDLER } from '../template'
import {
  isI18nData,
  isJSExpression,
  isJSFunction,
  isJSSlot,
  isPlainObject,
} from '../value'
import type { ThisResolver } from './this'
import { rewriteThisTo } from './this'

interface NodeSchema {
  componentName: string
  props?: Record<string, unknown>
  children?: unknown
  condition?: unknown
  loop?: unknown
  loopArgs?: [string?, string?]
}

/** A child of an element: JSX text, an element, or an expression. */
interface Child {
  kind: 'text' | 'element' | 'expression'
  code: string
}

/** A node with a condition other than `true`. */
const conditional = (node: unknown) =>
  isPlainObject(node) &&
  node.condition !== undefined &&
  node.condition !== null &&
  node.condition !== true

const IDENTIFIER = /^[A-Za-z_$][\w$]*$/
const ATTRIBUTE = /^[A-Za-z_$][\w$-]*$/
/** Text that reads the same as JSX text. */
const PLAIN_TEXT = /^[^{}<>&\n]+$/
/** A string that reads the same as a JSX attribute string. */
const PLAIN_ATTRIBUTE = /^[^"&\n\\]*$/
const NAMESPACES: Record<string, string> = {
  Page: 'page',
  Block: 'block',
  Component: 'component',
}

/**
 * JSX of a root's node tree, like the React renderer: props, events, i18n,
 * slots (elements, or render functions with params), conditions, loops and
 * children. `this.<name>` resolves to the names of the component's scope, the
 * loop arguments and slot params first.
 */
export class JsxBuilder {
  readonly components = new Map<string, ResolvedComponent>()
  /** A looped Fragment uses `Fragment` of `react` (for its key). */
  usesFragment = false
  /** Loop arguments and slot params, innermost last. */
  private readonly scopes: string[][] = []

  constructor(
    private readonly resolver: ComponentResolver,
    private readonly resolveThis: ThisResolver,
    private readonly warn: (message: string) => void,
  ) {}

  private resolveName = (name: string) =>
    this.scopes.some((scope) => scope.includes(name))
      ? name
      : this.resolveThis(name)

  private withScope<T>(names: string[], build: () => T): T {
    this.scopes.push(names)
    try {
      return build()
    } finally {
      this.scopes.pop()
    }
  }

  private expr(code: string) {
    const result = rewriteThisTo(code, this.resolveName, this.warn)
    if (result === null) {
      this.warn(`Expression "${code}" does not parse; kept as is`)
      return code
    }
    return result
  }

  private handler(code: string) {
    const bound = BOUND_HANDLER.exec(code.trim())
    if (!bound) return this.expr(code)
    const [, method, params] = bound
    const target = this.resolveName(method) ?? `this.${method}`
    return params.trim()
      ? `(...args) => ${target}(...args, ${this.expr(params.trim())})`
      : target
  }

  private context(name: string) {
    return this.resolveName(name) ?? `this.${name}`
  }

  /** A schema value as a JavaScript expression. */
  value(value: unknown): string {
    if (isJSExpression(value)) return this.expr(value.value) || 'undefined'
    if (isJSFunction(value)) return this.handler(value.value)
    if (isI18nData(value)) {
      const params = value.params ? `, ${this.value(value.params)}` : ''
      return `${this.context('i18n')}(${JSON.stringify(value.key)}${params})`
    }
    if (isJSSlot(value)) return this.slot(value.value, value.params)
    if (isNodeSchemaLike(value)) return this.fragment([value])
    if (Array.isArray(value)) {
      return `[${value.map((item) => this.value(item)).join(', ')}]`
    }
    if (isPlainObject(value)) {
      const entries = Object.entries(value).map(
        ([key, item]) =>
          `${IDENTIFIER.test(key) ? key : JSON.stringify(key)}: ${this.value(item)}`,
      )
      return entries.length ? `{ ${entries.join(', ')} }` : '{}'
    }
    return value === undefined ? 'undefined' : JSON.stringify(value)
  }

  /** A slot: its content, a function of its params when it has some. */
  private slot(content: unknown, slotParams: string[] = []) {
    const params = slotParams.filter(Boolean)
    if (!params.length) return this.fragment(content)
    return `(${params.join(', ')}) => ${this.withScope(params, () => this.fragment(content))}`
  }

  /** Nodes as one expression: `null`, the only child, or a fragment. */
  private fragment(nodes: unknown) {
    const children = this.children(nodes)
    if (!children.length) return 'null'
    if (children.length === 1 && children[0].kind !== 'text')
      return children[0].code
    return `<>${this.content(children)}</>`
  }

  private resolve(componentName: string) {
    const resolved = this.resolver.resolve(componentName)
    if (!resolved) {
      this.warn(
        `Component "${componentName}" has no import: it is not in the material manifests`,
      )
      return componentName
    }
    if (resolved.importFrom) this.components.set(resolved.tag, resolved)
    return resolved.tag
  }

  private attribute(name: string, value: unknown) {
    if (typeof value === 'string' && PLAIN_ATTRIBUTE.test(value)) {
      if (ATTRIBUTE.test(name)) return `${name}="${value}"`
    }
    const code = this.value(value)
    return ATTRIBUTE.test(name)
      ? `${name}={${code}}`
      : `{...{ ${JSON.stringify(name)}: ${code} }}`
  }

  private element(schema: NodeSchema, key?: string): string {
    const isHtml = schema.componentName === HTML_CONTENT
    const tag = isHtml ? 'iframe' : this.resolve(schema.componentName)
    const split = splitNodeSchema(schema)
    const attrs = key ? [`key={${key}}`] : []
    if (isHtml) {
      const { html } = split.props
      attrs.push('sandbox=""')
      // Never a string attribute, which prettier would format
      if (html !== undefined) attrs.push(`srcDoc={${this.value(html)}}`)
      split.props = htmlContentProps(split.props)
      split.slots = {}
      split.children = []
    }
    for (const [name, value] of Object.entries(split.props)) {
      if (name.startsWith('__')) continue
      if (name === 'ref' && typeof value === 'string') {
        this.warn(`The string ref "${value}" of ${tag} is not exported`)
        continue
      }
      attrs.push(this.attribute(name === 'class' ? 'className' : name, value))
    }
    let children = this.children(split.children)
    for (const [name, slot] of Object.entries(split.slots)) {
      if (name !== 'default') {
        attrs.push(`${name}={${this.slot(slot.children, slot.params)}}`)
      } else if (slot.params?.length) {
        children = [
          { kind: 'expression', code: this.slot(slot.children, slot.params) },
        ]
      } else {
        children = this.children(slot.children)
      }
    }
    const open = [tag, ...attrs].join(' ')
    return children.length
      ? `<${open}>${this.content(children)}</${tag}>`
      : `<${open} />`
  }

  /** A node as a child. */
  private node(node: unknown): Child | null {
    if (typeof node === 'string') {
      return PLAIN_TEXT.test(node)
        ? { kind: 'text', code: node }
        : { kind: 'expression', code: JSON.stringify(node) }
    }
    if (typeof node === 'number' || typeof node === 'boolean')
      return { kind: 'expression', code: JSON.stringify(node) }
    if (isJSExpression(node) || isI18nData(node))
      return { kind: 'expression', code: this.value(node) }
    if (!isPlainObject(node) || typeof node.componentName !== 'string')
      return null
    let schema = node as unknown as NodeSchema
    if (schema.condition === false) return null
    // Like the renderer, a string `text` is the children of a Text
    if (
      schema.componentName === 'Text' &&
      typeof schema.props?.text === 'string'
    )
      schema = { ...schema, children: [schema.props.text] }
    if (schema.componentName === 'Leaf') {
      return { kind: 'expression', code: this.fragment(schema.children) }
    }

    const named = this.resolver.named(schema)
    if (!named.node) {
      this.warn(named.warning)
      return null
    }
    schema = named.node

    const hasCondition = conditional(schema)
    const fragment = this.fragmentChildren(schema)
    // The renderer evaluates the condition of a loop node for each item
    const build = (key?: string) => {
      const element = fragment
        ? this.fragmentElement(fragment, key)
        : this.element(schema, key)
      return hasCondition
        ? `!!(${this.value(schema.condition)}) && ${element}`
        : element
    }
    // Like the renderer, a falsy literal loop renders the node once
    if (schema.loop) {
      const args = loopArgsOf(schema)
      // Like the renderer, only an array iterates
      const value = this.value(schema.loop)
      const list = Array.isArray(schema.loop)
        ? value
        : isJSExpression(schema.loop)
          ? `(Array.isArray(${value}) ? ${value} : [])`
          : '[]'
      const item = this.withScope(args, () => build(args[1]))
      return {
        kind: 'expression',
        code: `${list}.map((${args.join(', ')}) => ${item})`,
      }
    }
    return hasCondition
      ? { kind: 'expression', code: build() }
      : { kind: 'element', code: build() }
  }

  private children(children: unknown): Child[] {
    if (children === undefined || children === null || children === '')
      return []
    const list = Array.isArray(children) ? children : [children]
    return list.flatMap((child) => {
      // Without a condition or a loop, a Fragment's children render inline
      const fragment = this.fragmentChildren(child)
      if (fragment && !conditional(child) && !(child as NodeSchema).loop)
        return this.children(fragment)
      const built = this.node(child)
      return built ? [built] : []
    })
  }

  /**
   * A Fragment with a condition or a loop: its children in `<>...</>`, or in
   * a keyed `<Fragment>` inside a loop.
   */
  private fragmentElement(children: unknown, key?: string) {
    const content = this.content(this.children(children))
    if (!key) return `<>${content}</>`
    this.usesFragment = true
    return `<Fragment key={${key}}>${content}</Fragment>`
  }

  /** The children of a Fragment that has some: the renderer renders them. */
  private fragmentChildren(node: unknown) {
    if (!isPlainObject(node) || node.componentName !== 'Fragment') return
    const { slots, children } = splitNodeSchema(node as unknown as NodeSchema)
    if (slots.default) return slots.default.children
    return children.length ? children : undefined
  }

  /** Children as JSX content. */
  private content(children: Child[]) {
    return children
      .map((child) =>
        child.kind === 'expression' ? `{${child.code}}` : child.code,
      )
      .join('')
  }

  /** The root element: a `div` like the renderer's (`lce-page lce-<file>`, ...). */
  root(root: NodeSchema & { fileName?: string }): string {
    const props = root.props ?? {}
    const base = [
      `lce-${NAMESPACES[root.componentName] ?? 'component'}`,
      fileClassNameOf(root.fileName),
    ]
      .filter(Boolean)
      .join(' ')
    const { className, style, id } = props
    const attrs = [
      typeof className === 'string' || className === undefined
        ? `className="${[base, className].filter(Boolean).join(' ')}"`
        : `className={\`${base} \${${this.value(className)}}\`}`,
    ]
    if (id !== undefined) attrs.push(this.attribute('id', id))
    if (style !== undefined) attrs.push(this.attribute('style', style))
    const children = this.children(root.children)
    return children.length
      ? `<div ${attrs.join(' ')}>${this.content(children)}</div>`
      : `<div ${attrs.join(' ')} />`
  }
}
