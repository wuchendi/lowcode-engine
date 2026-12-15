import type { SchemaSlot } from '@cdlab996/lowcode-protocol'
import {
  eventNameOf,
  fileClassNameOf,
  HTML_CONTENT,
  htmlContentProps,
  isEventKey,
  loopArgsOf,
  modelOf,
  splitNodeSchema,
} from '@cdlab996/lowcode-protocol'
import type { ComponentResolver, ResolvedComponent } from './components'
import { templateExpression } from './expression'
import { APP_DIRECTIVES } from './project'
import type { VueVersion } from './types'
import type { JSSlot } from './value'
import {
  isI18nData,
  isJSExpression,
  isJSFunction,
  isPlainObject,
  toCode,
} from './value'

interface NodeSchema {
  componentName: string
  props?: Record<string, unknown>
  children?: unknown
  condition?: unknown
  loop?: unknown
  loopArgs?: [string?, string?]
}

export interface TemplateResult {
  template: string
  /** Components the template uses, by tag. */
  components: Map<string, ResolvedComponent>
  /** Directives the generated app registers (see `APP_DIRECTIVES`). */
  directives: Set<string>
}

const INDENT = '  '
/** Vue's HTML and SVG tag names (`isHTMLTag`, `isSVGTag`), lowercase. */
const RESERVED_TAG = new Set(
  (
    'html,body,base,head,link,meta,style,title,address,article,aside,footer,' +
    'header,hgroup,h1,h2,h3,h4,h5,h6,nav,section,div,dd,dl,dt,figcaption,' +
    'figure,picture,hr,img,li,main,ol,p,pre,ul,a,b,abbr,bdi,bdo,br,cite,code,' +
    'data,dfn,em,i,kbd,mark,q,rp,rt,ruby,s,samp,small,span,strong,sub,sup,' +
    'time,u,var,wbr,area,audio,map,track,video,embed,object,param,source,' +
    'canvas,script,noscript,del,ins,caption,col,colgroup,table,thead,tbody,' +
    'td,th,tr,button,datalist,fieldset,form,input,label,legend,meter,' +
    'optgroup,option,output,progress,select,textarea,details,dialog,menu,' +
    'summary,template,blockquote,iframe,tfoot,rtc,menuitem,content,element,' +
    'shadow,search,svg,animate,animatemotion,animatetransform,circle,' +
    'clippath,color-profile,cursor,defs,desc,discard,ellipse,feblend,' +
    'fecolormatrix,fecomponenttransfer,fecomposite,feconvolvematrix,' +
    'fediffuselighting,fedisplacementmap,fedistantlight,fedropshadow,feflood,' +
    'fefunca,fefuncb,fefuncg,fefuncr,fegaussianblur,feimage,femerge,' +
    'femergenode,femorphology,feoffset,fepointlight,fespecularlighting,' +
    'fespotlight,fetile,feturbulence,filter,font-face,foreignobject,g,glyph,' +
    'hatch,hatchpath,image,line,lineargradient,marker,mask,mesh,meshgradient,' +
    'meshpatch,meshrow,metadata,mpath,path,pattern,polygon,polyline,' +
    'radialgradient,rect,set,solidcolor,stop,switch,symbol,text,textpath,' +
    'tspan,unknown,use,view'
  ).split(','),
)
const NAMESPACES: Record<string, string> = {
  Page: 'page',
  Block: 'block',
  Component: 'component',
}
/** The component giving its default slot its other slots (`src/lowcode`). */
const LC_SLOTS: ResolvedComponent = {
  tag: 'LcSlots',
  importFrom: { source: '../lowcode', imported: 'LcSlots', local: 'LcSlots' },
}
const BUILTIN_DIRECTIVES = ['v-show', 'v-html', 'v-text', 'v-model', 'v-once']
/** `this.<method>.apply(...)` handlers written by the event binding dialog. */
export const BOUND_HANDLER =
  /^function\s*\(\s*\)\s*\{\s*return\s+this\.([\w$]+)\.apply\(\s*this\s*,\s*Array\.prototype\.slice\.call\(\s*arguments\s*\)\.concat\(\[([\s\S]*)\]\)\s*\)\s*;?\s*\}$/

const escapeAttr = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;')

/**
 * Text as the renderer shows it. Whitespace Vue would condense or the layout
 * would trim (leading, trailing, runs, other than a space) is kept in an
 * interpolated string literal.
 */
function escapeText(text: string) {
  if (text.includes('{{') || /^\s|\s$|\s\s|[^\S ]/.test(text)) {
    // `<` and `}` would end the interpolation early
    const literal = JSON.stringify(text)
      .replace(/</g, '\\u003c')
      .replace(/\}/g, '\\u007d')
    return `{{ ${literal} }}`
  }
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/"/g, '&quot;')
}

/**
 * Whether child lines include text or an interpolation: whitespace next to
 * text renders as a space, so such children are written on one line.
 */
const hasText = (lines: string[]) =>
  lines.some((line) => !line.trim().startsWith('<'))
const inline = (lines: string[]) => lines.map((line) => line.trim()).join('')

export class TemplateBuilder {
  private readonly components = new Map<string, ResolvedComponent>()
  private readonly directives = new Set<string>()
  /** Slots in the prop values of the node being written (`LcSlots`). */
  private nestedSlots: { name: string; slot: JSSlot }[] = []
  private slotCount = 0

  constructor(
    private readonly resolver: ComponentResolver,
    private readonly vue: VueVersion,
    private readonly warn: (message: string) => void,
  ) {}

  private expr(code: string) {
    const result = templateExpression(code)
    if (result === null) {
      this.warn(`Expression "${code}" does not parse; kept as is`)
      return code
    }
    return result
  }

  private value(value: unknown) {
    return toCode(value, {
      expression: (code) => this.expr(code),
      fn: (code) => this.expr(code),
      slot: (slot) => {
        const name = `lcSlot${this.slotCount++}`
        this.nestedSlots.push({ name, slot })
        return name
      },
    })
  }

  private resolve(componentName: string) {
    const resolved = this.resolver.resolve(componentName)
    if (!resolved) {
      this.warn(
        `Component "${componentName}" has no import: it is not in the material manifests`,
      )
      return null
    }
    if (!resolved.importFrom) return resolved
    const component = RESERVED_TAG.has(resolved.tag.toLowerCase())
      ? this.alias(resolved)
      : resolved
    this.components.set(component.tag, component)
    return component
  }

  /**
   * The component under a tag Vue does not take for a reserved HTML / SVG
   * element (Vue 2 renders `<Text>` as the SVG `text`): `Lc<Tag>`, numbered
   * when another component of the file or the materials has that name.
   */
  private alias(resolved: ResolvedComponent): ResolvedComponent {
    const { importFrom } = resolved
    for (let n = 1; ; n++) {
      const tag = `Lc${resolved.tag}${n > 1 ? n : ''}`
      const taken = this.components.get(tag)
      const free = taken
        ? taken.importFrom?.source === importFrom?.source &&
          taken.importFrom?.imported === importFrom?.imported &&
          taken.sub === resolved.sub
        : !this.resolver.resolve(tag)?.importFrom
      if (!free) continue
      return {
        ...resolved,
        tag,
        importFrom:
          importFrom && importFrom.local === resolved.tag
            ? { ...importFrom, local: tag }
            : importFrom,
      }
    }
  }

  /** Attributes and slot templates of a node (see `splitNodeSchema`). */
  private props(node: NodeSchema, depth: number) {
    const split = splitNodeSchema(node)
    const attrs: string[] = []
    if (node.componentName === HTML_CONTENT) {
      const { html } = split.props
      attrs.push('sandbox=""')
      // Always bound: Vue 2 rejects `{{` in an attribute, and prettier
      // formats a literal srcdoc
      if (html !== undefined)
        attrs.push(`:srcdoc="${escapeAttr(this.value(html))}"`)
      split.props = htmlContentProps(split.props)
      split.slots = {}
      split.children = []
    }
    for (const [key, value] of Object.entries(split.props)) {
      if (key.startsWith('__')) continue
      const model = modelOf(key)
      // A v-model of a literal value is a plain prop
      const name =
        model && !isJSExpression(value)
          ? (model.arg ?? (this.vue === 3 ? 'modelValue' : 'value'))
          : key
      if (model?.arg && name === key && this.vue === 2) {
        // Vue 2 has no v-model arguments: `.sync` listens to update:<arg>
        attrs.push(`:${model.arg}.sync="${escapeAttr(this.value(value))}"`)
      } else if (name.startsWith('v-')) {
        const directive = name.split(':')[0].split('.')[0]
        if (directive in APP_DIRECTIVES) {
          this.directives.add(directive)
        } else if (!BUILTIN_DIRECTIVES.includes(directive)) {
          this.warn(
            `Directive "${directive}" must be registered in the generated app`,
          )
        }
        attrs.push(`${name}="${escapeAttr(this.value(value))}"`)
      } else if (isEventKey(name) && isJSFunction(value)) {
        attrs.push(
          `@${eventNameOf(name)}="${escapeAttr(this.handler(value.value))}"`,
        )
      } else if (typeof value === 'string') {
        attrs.push(`${name}="${escapeAttr(value)}"`)
      } else {
        attrs.push(`:${name}="${escapeAttr(this.value(value))}"`)
      }
    }
    const slots = Object.entries(split.slots).map(([name, slot]) =>
      this.slot(name, slot, depth),
    )
    return { attrs, slots, children: split.children }
  }

  private handler(code: string) {
    const bound = BOUND_HANDLER.exec(code.trim())
    if (!bound) return this.expr(code)
    const [, method, params] = bound
    return params.trim()
      ? `(...args) => ${method}(...args, ${this.expr(params.trim())})`
      : method
  }

  private slot(name: string, slot: SchemaSlot, depth: number) {
    const pad = INDENT.repeat(depth)
    const scope = slot.params?.length ? `="${slot.params.join(', ')}"` : ''
    const children = this.children(slot.children, depth + 1)
    if (!children.length) return `${pad}<template #${name}${scope} />`
    return hasText(children)
      ? `${pad}<template #${name}${scope}>${inline(children)}</template>`
      : `${pad}<template #${name}${scope}>\n${children.join('\n')}\n${pad}</template>`
  }

  /** Lines of the children at `depth`. */
  children(children: unknown, depth: number): string[] {
    if (children === undefined || children === null || children === '')
      return []
    const list = Array.isArray(children) ? children : [children]
    return list.flatMap((child) => this.node(child, depth)).filter(Boolean)
  }

  /** Top-level entries of a node: several for an inline Fragment. */
  node(node: unknown, depth: number): string[] {
    const pad = INDENT.repeat(depth)
    if (typeof node === 'string') return [pad + escapeText(node)]
    if (typeof node === 'number' || typeof node === 'boolean')
      return [pad + String(node)]
    if (isJSExpression(node) || isI18nData(node))
      return [`${pad}{{ ${this.value(node)} }}`]
    if (!isPlainObject(node) || typeof node.componentName !== 'string')
      return []
    let schema = node as unknown as NodeSchema
    if (schema.condition === false) return []

    if (schema.componentName === 'Leaf')
      return this.children(splitNodeSchema(schema).children, depth)

    const named = this.resolver.named(schema)
    if (!named.node) {
      this.warn(named.warning)
      return []
    }
    schema = named.node

    // A Fragment with children renders them inline, without a component
    const fragment =
      schema.componentName === 'Fragment'
        ? splitNodeSchema(schema).children
        : []
    const resolved =
      fragment.length || schema.componentName === HTML_CONTENT
        ? undefined
        : this.resolve(schema.componentName)
    // Like the renderer: a component not found shows its name
    const unknown = resolved === null
    const tag = fragment.length
      ? 'template'
      : schema.componentName === HTML_CONTENT
        ? 'iframe'
        : (resolved?.tag ?? 'div')
    const directives: string[] = []
    const loop: string[] = []
    const hasCondition =
      schema.condition !== undefined &&
      schema.condition !== null &&
      schema.condition !== true
    // Like the renderer, a falsy literal loop renders the node once
    const hasLoop = !!schema.loop
    const condition = hasCondition ? this.value(schema.condition) : ''
    if (hasLoop) {
      const [item, index] = loopArgsOf(schema)
      // Like the renderer, only an array iterates
      const value = this.value(schema.loop)
      const list = Array.isArray(schema.loop)
        ? value
        : isJSExpression(schema.loop)
          ? `(Array.isArray(${value}) ? ${value} : [])`
          : '[]'
      loop.push(`v-for="(${item}, ${index}) in ${escapeAttr(list)}"`)
      const key = `:key="${index}"`
      if (this.vue === 3) loop.push(key)
      // Vue 2 cannot key a <template>
      else if (!fragment.length) directives.push(key)
    }
    if (hasCondition) directives.unshift(`v-if="${escapeAttr(condition)}"`)
    // The condition is evaluated for each item, inside the loop
    const nested = hasLoop && hasCondition
    if (!nested) directives.unshift(...loop)
    // A <template> without a directive is a native element in Vue 3
    if (fragment.length && !directives.length)
      return this.children(fragment, depth)

    const innerDepth = nested ? depth + 1 : depth
    const innerPad = INDENT.repeat(innerDepth)
    const outer = this.nestedSlots
    this.nestedSlots = []
    const { attrs, slots, children } = fragment.length
      ? { attrs: [], slots: [], children: fragment }
      : unknown
        ? {
            attrs: [],
            slots: [],
            children: [
              `component not found: ${schema.componentName}`,
              ...splitNodeSchema(schema).children,
            ],
          }
        : this.props(schema, innerDepth + 1)
    const nestedSlots = this.nestedSlots
    this.nestedSlots = outer
    let element: string
    if (nestedSlots.length) {
      // Its own slots given to its default slot, where the props use them
      this.components.set('LcSlots', LC_SLOTS)
      const slotDepth = innerDepth + 1
      const slotPad = INDENT.repeat(slotDepth)
      const own = nestedSlots.map(({ name, slot }) =>
        this.slot(
          name,
          { params: slot.params ?? [], children: slot.value } as SchemaSlot,
          slotDepth,
        ),
      )
      const inner = this.element(
        tag,
        attrs,
        [...this.children(children, slotDepth + 2), ...slots],
        slotDepth + 1,
      )
      const names = nestedSlots.map(({ name }) => name).join(', ')
      element = `${innerPad}<${['LcSlots', ...directives].join(' ')}>\n${own.join('\n')}\n${slotPad}<template #default="{ ${names} }">\n${inner}\n${slotPad}</template>\n${innerPad}</LcSlots>`
    } else {
      element = this.element(
        tag,
        [...directives, ...attrs],
        [...this.children(children, innerDepth + 1), ...slots],
        innerDepth,
      )
    }
    return [
      nested
        ? `${pad}<template ${loop.join(' ')}>\n${element}\n${pad}</template>`
        : element,
    ]
  }

  /** An element with its attributes and child lines at `depth`. */
  private element(tag: string, attrs: string[], body: string[], depth: number) {
    const pad = INDENT.repeat(depth)
    const open = [tag, ...attrs].join(' ')
    if (body.length === 0) return `${pad}<${open} />`
    if (hasText(body)) return `${pad}<${open}>${inline(body)}</${tag}>`
    return `${pad}<${open}>\n${body.join('\n')}\n${pad}</${tag}>`
  }

  /**
   * Template of a root (Page, Block, Component): a `div` like the
   * renderer's (`lce-page lce-<file>`, the root's class and style).
   */
  root(
    root: NodeSchema & {
      fileName?: string
      props?: Record<string, unknown>
    },
  ): TemplateResult {
    const base = [
      `lce-${NAMESPACES[root.componentName] ?? 'component'}`,
      fileClassNameOf(root.fileName),
    ]
      .filter(Boolean)
      .join(' ')
    const { className, style } = root.props ?? {}
    const attrs = [`class="${escapeAttr(base)}"`]
    if (typeof className === 'string' && className) {
      attrs[0] = `class="${escapeAttr(`${base} ${className}`)}"`
    } else if (className != null && typeof className !== 'string') {
      attrs.push(`:class="${escapeAttr(this.value(className))}"`)
    }
    if (style !== undefined) {
      attrs.push(`:style="${escapeAttr(this.value(style))}"`)
    }
    const open = `<div ${attrs.join(' ')}`
    const children = this.children(root.children, 2)
    const body = !children.length
      ? `  ${open} />`
      : hasText(children)
        ? `  ${open}>${inline(children)}</div>`
        : `  ${open}>\n${children.join('\n')}\n  </div>`
    return {
      template: `<template>\n${body}\n</template>`,
      components: this.components,
      directives: this.directives,
    }
  }
}
