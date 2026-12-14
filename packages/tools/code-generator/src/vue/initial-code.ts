import { parse } from 'acorn'
import MagicString from 'magic-string'
import type { RootSchema } from '../script'
import { isJSExpression, isJSFunction, toCode } from '../value'

/** The names of the page: how `this.<name>` reads in `setup()`. */
interface Names {
  refs: Set<string>
  reactives: Set<string>
  computed: Set<string>
  methods: Set<string>
  /** Members of the scope the code reads: taken from `usePage()`. */
  used: Set<string>
}

const LIFECYCLES: Record<string, string> = {
  componentDidMount: 'onMounted',
  componentDidUpdate: 'onUpdated',
  componentWillUnmount: 'onBeforeUnmount',
  componentDidCatch: 'onErrorCaptured',
}

const isIdentifier = (name: string) => /^[A-Za-z_$][\w$]*$/.test(name)

/** Indents the lines after the first by `indent`, keeping their nesting. */
function reindent(code: string, indent: string) {
  const [first, ...rest] = code.split('\n')
  const depths = rest
    .filter((line) => line.trim())
    .map((line) => line.length - line.trimStart().length)
  const depth = depths.length ? Math.min(...depths) : 0
  return [
    first,
    ...rest.map((line) => (line.trim() ? indent + line.slice(depth) : '')),
  ].join('\n')
}

/** `this.<member>` of a function, as the names of `setup()`. */
function rewriteThis(s: MagicString, fn: any, names: Names) {
  const member = (node: any, key: string) =>
    node?.type === 'MemberExpression' &&
    !node.computed &&
    node.object.type === 'ThisExpression' &&
    node.property.name === key
  const visit = (node: any): void => {
    if (!node || typeof node.type !== 'string') return
    // A function of its own has another `this`
    if (
      node !== fn &&
      (node.type === 'FunctionExpression' ||
        node.type === 'FunctionDeclaration')
    ) {
      return
    }
    if (
      node.type === 'MemberExpression' &&
      !node.computed &&
      member(node.object, 'state')
    ) {
      const key: string = node.property.name
      s.overwrite(
        node.start,
        node.end,
        names.refs.has(key)
          ? `${key}.value`
          : names.reactives.has(key)
            ? key
            : (names.used.add('state'), `state.${key}`),
      )
      return
    }
    if (
      node.type === 'MemberExpression' &&
      !node.computed &&
      node.object.type === 'ThisExpression'
    ) {
      const name: string = node.property.name
      if (!names.methods.has(name) && !names.computed.has(name)) {
        names.used.add(name)
      }
      s.overwrite(
        node.start,
        node.end,
        names.computed.has(name) ? `${name}.value` : name,
      )
      return
    }
    for (const child of Object.values(node)) {
      if (Array.isArray(child)) child.forEach(visit)
      else if (child && typeof (child as any).type === 'string') visit(child)
    }
  }
  visit(fn.body)
  fn.params.forEach(visit)
}

/** A saved function: its parts with `this` rewritten. */
function functionOf(value: string, names: Names) {
  const source = `(${value})`
  const fn = (parse(source, { ecmaVersion: 'latest' }) as any).body[0]
    .expression
  const s = new MagicString(source)
  rewriteThis(s, fn, names)
  const params = fn.params.length
    ? s.slice(fn.params[0].start, fn.params[fn.params.length - 1].end)
    : ''
  const body =
    fn.body.type === 'BlockStatement'
      ? s.slice(fn.body.start, fn.body.end)
      : `{\n  return ${s.slice(fn.body.start, fn.body.end)};\n}`
  return { async: !!fn.async, params, body }
}

/** A saved function as an arrow function. */
function arrow(value: unknown, names: Names, indent: string) {
  if (!isJSFunction(value)) return null
  const { async, params, body } = functionOf(value.value, names)
  return reindent(`${async ? 'async ' : ''}(${params}) => ${body}`, indent)
}

const isPlainObject = (value: unknown): value is Record<string, unknown> =>
  !!value &&
  typeof value === 'object' &&
  !Array.isArray(value) &&
  !isJSExpression(value) &&
  !isJSFunction(value)

/**
 * The Composition API source of a root schema without source code, as the
 * Vue source panel writes it: a `ref` or `reactive` per state entry, a
 * `computed` per computed value, the watchers, a function per method and
 * the lifecycle hooks; `this.<name>` becomes the name of `setup()`, the
 * scope members (`utils`, `i18n`, ...) come from `usePage()`.
 */
export function vueInitialCode(
  schema: Pick<
    RootSchema,
    'state' | 'methods' | 'lifeCycles' | 'computed' | 'watch' | 'meta'
  >,
) {
  const state = schema.state ?? {}
  const names: Names = {
    refs: new Set(),
    reactives: new Set(),
    computed: new Set(Object.keys(schema.computed ?? {})),
    methods: new Set(Object.keys(schema.methods ?? {})),
    used: new Set(),
  }
  for (const [key, value] of Object.entries(state)) {
    ;(isPlainObject(value) ? names.reactives : names.refs).add(key)
  }
  const imports = new Set<string>(['defineComponent'])
  const blocks: string[] = []
  const indent = '    '

  const stateLines = Object.entries(state)
    .filter(([key]) => isIdentifier(key))
    .map(([key, value]) => {
      const factory = names.reactives.has(key) ? 'reactive' : 'ref'
      imports.add(factory)
      return `${indent}const ${key} = ${factory}(${toCode(value)});`
    })
  if (stateLines.length) blocks.push(stateLines.join('\n'))

  const computedLines = Object.entries(schema.computed ?? {}).flatMap(
    ([key, value]) => {
      const fn = arrow(value, names, indent)
      if (!fn || !isIdentifier(key)) return []
      imports.add('computed')
      return [`${indent}const ${key} = computed(${fn});`]
    },
  )
  if (computedLines.length) blocks.push(computedLines.join('\n'))

  for (const entry of schema.watch ?? []) {
    const { source, handler, deep, immediate } = (entry ?? {}) as Record<
      string,
      unknown
    >
    const from = arrow(source, names, indent)
    const to = arrow(handler, names, indent)
    if (!from || !to) continue
    imports.add('watch')
    const options = [deep && 'deep: true', immediate && 'immediate: true']
      .filter(Boolean)
      .join(', ')
    blocks.push(
      `${indent}watch(${from}, ${to}${options ? `, { ${options} }` : ''});`,
    )
  }

  for (const [key, value] of Object.entries(schema.methods ?? {})) {
    if (!isJSFunction(value) || !isIdentifier(key)) continue
    const fn = functionOf(value.value, names)
    blocks.push(
      `${indent}${reindent(`${fn.async ? 'async ' : ''}function ${key}(${fn.params}) ${fn.body}`, indent)}`,
    )
  }

  for (const [key, hook] of Object.entries(LIFECYCLES)) {
    const fn = arrow(schema.lifeCycles?.[key], names, indent)
    if (!fn) continue
    imports.add(hook)
    blocks.push(`${indent}${hook}(${fn});`)
  }

  const context = [...names.used].filter((name) => name !== 'props').sort()
  if (context.length) {
    blocks.unshift(`${indent}const { ${context.join(', ')} } = usePage();`)
  }
  const returned = [
    ...names.refs,
    ...names.reactives,
    ...names.computed,
    ...names.methods,
  ].filter(isIdentifier)
  blocks.push(`${indent}return { ${returned.join(', ')} };`)

  const declared = Array.isArray(schema.meta?.props) ? schema.meta.props : []
  const options = [
    ...(declared.length
      ? [`  props: [${declared.map((name) => `'${name}'`).join(', ')}],`]
      : []),
    `  setup(${declared.length || names.used.has('props') ? 'props' : ''}) {\n${blocks.join('\n\n')}\n  },`,
  ]
  const head = [
    `import { ${[...imports].sort().join(', ')} } from 'vue';`,
    ...(context.length ? ["import { usePage } from 'lowcode';"] : []),
  ]
  return `${head.join('\n')}\n\nexport default defineComponent({\n${options.join('\n')}\n});\n`
}
