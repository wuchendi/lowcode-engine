import { vueInitialCode } from '@cdlab996/lowcode-code-generator/source'
import type { RootSchema } from '@cdlab996/lowcode-types'
import MagicString from 'magic-string'
import { parseObjectExpression, parseValue } from '../components/JsEditor/parse'
import type { VueVersion } from '../components/JsEditor/types'
import { loadVueTypes } from '../components/JsEditor/types'
import type { PageName } from './source'
import {
  callOf,
  declaredIn,
  fail,
  functionValue,
  importName,
  indentLines,
  indentOf,
  isFunction,
  parseProgram,
  rewrite,
} from './source'
import type {
  BlockCode,
  Framework,
  FunctionEventParams,
  SourceResult,
} from './types'

const NEW_PAGE_STATE = { text: 'Hello LowCode' }

/** The lifecycle hooks of `setup()` and the lifecycles they are. */
const HOOKS: Record<string, string> = {
  onBeforeMount: 'constructor',
  onMounted: 'componentDidMount',
  onUpdated: 'componentDidUpdate',
  onBeforeUnmount: 'componentWillUnmount',
  onErrorCaptured: 'componentDidCatch',
}

/** What the page code may import. */
const IMPORTS: Record<string, string[]> = {
  vue: [
    'defineComponent',
    'ref',
    'reactive',
    'computed',
    'watch',
    ...Object.keys(HOOKS),
  ],
  lowcode: ['usePage'],
}

/** Declarations of `lowcode` for the editor. */
const LOWCODE_TYPES = `declare module 'lowcode' {
  /** The page context: utils, constants, dataSourceMap, reloadDataSource, i18n, ... */
  export function usePage(): {
    utils: Record<string, any>
    constants: Record<string, any>
    dataSourceMap: Record<string, { load(params?: object): Promise<any> }>
    reloadDataSource(): Promise<void>
    i18n(key: string, params?: object): string
    [key: string]: any
  }
}
`

const propName = (node: any): string =>
  node.type === 'Identifier' ? node.name : String(node.value)

/** The options object of `export default defineComponent({ ... })`. */
function componentOptions(program: any) {
  for (const node of program.body) {
    if (node.type !== 'ExportDefaultDeclaration') continue
    const { declaration } = node
    if (declaration.type === 'ObjectExpression') return declaration
    if (
      callOf(declaration, 'defineComponent') &&
      declaration.arguments[0]?.type === 'ObjectExpression'
    ) {
      return declaration.arguments[0]
    }
  }
  return null
}

/** The `setup` function of the component, or an error for the user. */
function requireSetup(program: any) {
  const options = componentOptions(program)
  if (!options) {
    throw new Error(
      'The source must be `export default defineComponent({ setup() { ... } })`',
    )
  }
  const property = options.properties.find(
    (p: any) => p.type === 'Property' && propName(p.key) === 'setup',
  )
  // `setup() {}` or `setup: function () {}`
  const setup = property && isFunction(property.value) ? property.value : null
  if (!setup) throw new Error('The component needs a `setup()` function')
  return { options, setup }
}

/** A function of the source as the value of a schema function. */
const jsFunction = (s: MagicString, node: any) => ({
  type: 'JSFunction' as const,
  value: functionValue(s, node),
})

/** The declared props: `props: ['a']` or `props: { a: ... }`. */
function declaredProps(code: string, options: any) {
  let declared: string[] | undefined
  for (const prop of options.properties) {
    const key = prop.type === 'Property' ? propName(prop.key) : null
    if (key === 'setup' || key === 'name') continue
    if (key !== 'props') {
      fail(
        'The Options API is not read: write the page in `setup()`',
        code,
        prop,
      )
    }
    const { value } = prop
    if (value.type === 'ArrayExpression') {
      declared = value.elements.map((element: any) =>
        element?.type === 'Literal' && typeof element.value === 'string'
          ? element.value
          : fail('Declare the props by their names', code, element ?? prop),
      )
    } else if (value.type === 'ObjectExpression') {
      declared = value.properties.map((p: any) =>
        p.type === 'Property' && !p.computed
          ? propName(p.key)
          : fail('Declare the props by their names', code, p),
      )
    } else {
      fail('`props` is an array or an object', code, value)
    }
  }
  return declared
}

/** An entry of the schema's `watch` from `watch(source, handler, options)`. */
function watcherOf(
  s: MagicString,
  code: string,
  call: any,
  pageNames: Map<string, PageName>,
) {
  const [source, handler, options] = call.arguments
  if (!source || !isFunction(handler) || call.arguments.length > 3) {
    fail('`watch` takes a source, a handler and options', code, call)
  }
  const entry: Record<string, unknown> = {}
  const target = source.type === 'Identifier' && pageNames.get(source.name)
  if (target && typeof target !== 'string') {
    // A ref or a computed value: its value
    entry.source = {
      type: 'JSFunction',
      value: `function () { return ${target.value} }`,
    }
  } else if (typeof target === 'string' && target.startsWith('this.state.')) {
    // A reactive object, watched deep as Vue does
    entry.source = {
      type: 'JSFunction',
      value: `function () { return ${target} }`,
    }
    entry.deep = true
  } else if (isFunction(source)) {
    rewrite(s, source, pageNames)
    entry.source = jsFunction(s, source)
  } else {
    fail('`watch` takes a ref, a reactive object or a getter', code, source)
  }
  rewrite(s, handler, pageNames)
  entry.handler = jsFunction(s, handler)
  if (options) {
    if (options.type !== 'ObjectExpression') {
      fail('The options of `watch` are an object', code, options)
    }
    for (const prop of options.properties) {
      const key = prop.type === 'Property' ? propName(prop.key) : ''
      if (
        !['deep', 'immediate'].includes(key) ||
        prop.value.type !== 'Literal' ||
        typeof prop.value.value !== 'boolean'
      ) {
        fail('`watch` takes the `deep` and `immediate` options', code, prop)
      }
      entry[key] = prop.value.value
    }
  }
  return entry as { source: unknown; handler: unknown }
}

function transform(_id: string, code: string): SourceResult {
  const program = parseProgram(code)
  const { options, setup } = requireSetup(program)
  // The imported functions by their local names
  const imported = new Map<string, string>()
  for (const node of program.body as any[]) {
    if (node.type === 'ExportDefaultDeclaration') continue
    const from = String(node.source?.value)
    if (node.type === 'ImportDeclaration' && IMPORTS[from]) {
      for (const spec of node.specifiers) {
        const name = spec.imported?.name
        if (!IMPORTS[from].includes(name)) {
          fail(
            `\`${name ?? spec.local.name}\` of '${from}' is not supported`,
            code,
            spec,
          )
        }
        imported.set(spec.local.name, name)
      }
      continue
    }
    fail(
      "Only the component and the imports of 'vue' and 'lowcode' (usePage) are supported",
      code,
      node,
    )
  }
  const declared = declaredProps(code, options)
  /** The imported function a call calls. */
  const callee = (node: any): string | undefined =>
    callOf(node) ? imported.get(node.callee.name) : undefined

  // Page names and what they are in the renderer
  const pageNames = new Map<string, PageName>()
  const [propsParam] = setup.params
  if (
    setup.params.length > 1 ||
    (propsParam && propsParam.type !== 'Identifier')
  ) {
    fail('`setup` takes one parameter, `props`', code, propsParam)
  }
  if (propsParam) pageNames.set(propsParam.name, 'this.props')

  const result: SourceResult = {
    state: {},
    methods: {},
    lifeCycles: {},
    computed: {},
    watch: [],
    meta: { props: declared },
  }
  const s = new MagicString(code)
  const functions: [string, any][] = []
  const getters: [string, any][] = []
  const watchers: any[] = []
  const hooks: [string, any][] = []
  const statements: any[] = setup.body.body

  statements.forEach((stmt, i) => {
    if (stmt.type === 'FunctionDeclaration') {
      functions.push([stmt.id.name, stmt])
      pageNames.set(stmt.id.name, `this.${stmt.id.name}`)
      return
    }
    if (stmt.type === 'VariableDeclaration' && stmt.declarations.length === 1) {
      const [{ id, init }] = stmt.declarations
      if (id.type === 'Identifier' && callee(init) === 'ref') {
        const [initial] = init.arguments
        result.state[id.name] = initial
          ? (parseValue(s, initial) as never)
          : null
        pageNames.set(id.name, { value: `this.state.${id.name}` })
        return
      }
      if (id.type === 'Identifier' && callee(init) === 'reactive') {
        const [initial] = init.arguments
        if (initial?.type !== 'ObjectExpression') {
          fail('`reactive` takes an object', code, initial ?? init)
        }
        result.state[id.name] = parseObjectExpression(s, initial) as never
        pageNames.set(id.name, `this.state.${id.name}`)
        return
      }
      if (id.type === 'Identifier' && callee(init) === 'computed') {
        const [getter] = init.arguments
        if (!isFunction(getter) || init.arguments.length > 1) {
          fail('`computed` takes a getter function', code, init)
        }
        getters.push([id.name, getter])
        pageNames.set(id.name, { value: `this.${id.name}` })
        return
      }
      if (callee(init) === 'usePage' && id.type === 'ObjectPattern') {
        for (const prop of id.properties) {
          if (
            prop.type !== 'Property' ||
            prop.computed ||
            prop.value.type !== 'Identifier'
          ) {
            fail('Destructure the names of `usePage()`', code, prop)
          }
          pageNames.set(prop.value.name, `this.${propName(prop.key)}`)
        }
        return
      }
      if (id.type === 'Identifier' && isFunction(init)) {
        functions.push([id.name, init])
        pageNames.set(id.name, `this.${id.name}`)
        return
      }
    }
    const called =
      stmt.type === 'ExpressionStatement' ? callee(stmt.expression) : undefined
    if (called === 'watch') {
      watchers.push(stmt.expression)
      return
    }
    const hook = called ?? ''
    if (HOOKS[hook]) {
      const [callback] = stmt.expression.arguments
      if (!isFunction(callback)) {
        fail(`\`${hook}\` takes a function`, code, stmt)
      }
      if (hooks.some(([name]) => name === hook)) {
        fail(`Write the code of \`${hook}\` in one call`, code, stmt)
      }
      hooks.push([hook, callback])
      return
    }
    // What `setup()` returns is for templates: the page renders its schema
    if (stmt.type === 'ReturnStatement' && i === statements.length - 1) return
    const call =
      stmt.type === 'VariableDeclaration'
        ? stmt.declarations[0]?.init
        : stmt.expression
    const name: string | undefined = callOf(call) ? call.callee.name : undefined
    const from = Object.keys(IMPORTS).find((key) =>
      IMPORTS[key].includes(name!),
    )
    if (name && from && !imported.has(name)) {
      fail(`Import \`${name}\` from '${from}'`, code, stmt)
    }
    fail(
      callOf(call)
        ? `\`${call.callee.name}\` is not supported: use ref, reactive, computed, watch, the lifecycle hooks, usePage and functions`
        : 'Only ref, reactive, computed, watch, the lifecycle hooks, usePage and functions are supported in `setup()`',
      code,
      stmt,
    )
  })

  for (const [name, node] of functions) {
    rewrite(s, node, pageNames)
    result.methods[name] = jsFunction(s, node)
  }
  for (const [name, getter] of getters) {
    rewrite(s, getter, pageNames)
    result.computed![name] = jsFunction(s, getter)
  }
  for (const call of watchers) {
    result.watch!.push(watcherOf(s, code, call, pageNames) as never)
  }
  for (const [hook, callback] of hooks) {
    rewrite(s, callback, pageNames)
    result.lifeCycles[HOOKS[hook]] = jsFunction(s, callback)
  }
  return result
}

/** Where new statements go in `setup()`: before its `return`. */
function insertionOf(code: string, setup: any) {
  const statements: any[] = setup.body.body
  const last = statements[statements.length - 1]
  const returned =
    last?.type === 'ReturnStatement' &&
    last.argument?.type === 'ObjectExpression'
      ? last
      : null
  const indent =
    statements.length > 0 &&
    code.slice(setup.body.start, statements[0].start).includes('\n')
      ? indentOf(code, statements[0].start)
      : `${indentOf(code, setup.body.start)}  `
  return {
    indent,
    /** Adds statements after the others, before the `return`. */
    add(s: MagicString, source: string) {
      const before = statements[statements.length - (returned ? 2 : 1)]
      if (before) s.appendLeft(before.end, `\n\n${indent}${source}`)
      else if (returned) s.appendLeft(returned.start, `${source}\n\n${indent}`)
      else s.appendLeft(setup.body.end - 1, `\n${indent}${source}\n`)
    },
    /** Adds names to the returned object, for templates. */
    expose(s: MagicString, names: string[]) {
      const object = returned?.argument
      if (!object || names.length === 0) return
      const property = object.properties[object.properties.length - 1]
      if (property) s.appendLeft(property.end, `, ${names.join(', ')}`)
      else s.appendLeft(object.start + 1, ` ${names.join(', ')} `)
    },
  }
}

/** `name(args) {}` (method shorthand) as a function declaration. */
const functionDeclaration = (source: string) =>
  /^(async\s+)?function\b/.test(source)
    ? source
    : source.replace(/^(async\s+)?/, (async) => `${async}function `)

function insertFunction(code: string, params: FunctionEventParams) {
  const { functionName: name, template } = params
  let setup: any
  try {
    setup = requireSetup(parseProgram(code)).setup
  } catch {
    return code
  }
  if (declaredIn(setup).has(name)) return code
  const fn = functionDeclaration((template ?? `${name}() {\n}`).trim())
  const s = new MagicString(code)
  const at = insertionOf(code, setup)
  at.add(s, indentLines(fn, at.indent))
  at.expose(s, [name])
  return s.toString()
}

function insertBlock(code: string, name: string, block: BlockCode) {
  const program = parseProgram(code)
  const { setup } = requireSetup(program)
  if (declaredIn(setup).has(name)) {
    throw new Error(`\`${name}\` is already a name of \`setup()\``)
  }
  const s = new MagicString(code)
  const reactive = importName(s, program, 'vue', 'reactive')
  const at = insertionOf(code, setup)
  const lines = [
    `const ${name} = ${reactive}(${indentLines(block.state, at.indent)});`,
    ...block.functions.map((fn) => indentLines(fn.trim(), at.indent)),
  ]
  at.add(s, lines.join(`\n\n${at.indent}`))
  const functions = block.functions.flatMap(
    (fn) => fn.match(/function\s+([\w$]+)/)?.[1] ?? [],
  )
  at.expose(s, [name, ...functions])
  return s.toString()
}

/** A new page starts with a state to edit. */
const initialCode = (schema: RootSchema) =>
  vueInitialCode(
    (schema.state || schema.methods
      ? schema
      : { ...schema, state: NEW_PAGE_STATE }) as never,
  )

export function vue(version: VueVersion): Framework {
  return {
    initialCode,
    transform,
    insertFunction,
    insertBlock,
    loadTypes: async () => [
      ...(await loadVueTypes(version)),
      {
        path: 'file:///node_modules/@types/lowcode/index.d.ts',
        content: LOWCODE_TYPES,
      },
    ],
    globals: { vue: 'Vue', 'vue-router': 'VueRouter' },
  }
}
