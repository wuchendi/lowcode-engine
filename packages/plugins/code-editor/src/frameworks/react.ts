import type { IPublicTypeRootSchema } from '@cdlab996/lowcode-types'
import { isJSExpression, isJSFunction } from '@cdlab996/lowcode-utils'
import { parse } from 'acorn'
import MagicString from 'magic-string'
import type { FunctionEventParams } from '../components/JsEditor/insert'
import { parseObjectExpression } from '../components/JsEditor/parse'
import type { Framework, SourceResult } from './types'

const NEW_PAGE_STATE = { text: 'Hello LowCode' }

/** What the page code may import. */
const IMPORTS: Record<string, string[]> = {
  react: ['useState', 'useEffect'],
  lowcode: ['usePage'],
}

/** Declarations of `react` and `lowcode` for the editor. */
const TYPES = `declare module 'react' {
  export function useState<S>(initial: S): [S, (state: Partial<S> | ((prev: S) => Partial<S>)) => void]
  export function useEffect(effect: () => void | (() => void), deps: []): void
}
declare module 'lowcode' {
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

const lineOf = (code: string, pos: number) =>
  code.slice(0, pos).split('\n').length

function fail(message: string, code: string, node: { start: number }): never {
  throw new Error(`${message} (line ${lineOf(code, node.start)})`)
}

function parseProgram(code: string) {
  try {
    return parse(code, { ecmaVersion: 'latest', sourceType: 'module' })
  } catch (error) {
    const { pos, loc } = error as { pos?: number; loc?: { line: number } }
    if (pos !== undefined && code[pos] === '<') {
      throw new Error(
        `JSX is not supported (line ${loc?.line}): the page renders its schema, functions are plain JavaScript`,
      )
    }
    throw error
  }
}

/** The `export default function Page(props) {}` of the program. */
function pageFunction(program: any) {
  for (const node of program.body) {
    if (
      node.type === 'ExportDefaultDeclaration' &&
      node.declaration.type === 'FunctionDeclaration'
    ) {
      return node.declaration
    }
  }
  return null
}

const isFunction = (node: any) =>
  node?.type === 'ArrowFunctionExpression' ||
  node?.type === 'FunctionExpression'

/** `name(...)` with an identifier callee. */
const callOf = (node: any, name?: string) =>
  node?.type === 'CallExpression' &&
  node.callee.type === 'Identifier' &&
  (!name || node.callee.name === name)

/** Names a pattern declares. */
function patternNames(node: any, names: string[] = []): string[] {
  if (!node) return names
  switch (node.type) {
    case 'Identifier':
      names.push(node.name)
      break
    case 'ObjectPattern':
      for (const prop of node.properties) {
        patternNames(
          prop.type === 'RestElement' ? prop.argument : prop.value,
          names,
        )
      }
      break
    case 'ArrayPattern':
      for (const element of node.elements) patternNames(element, names)
      break
    case 'RestElement':
      patternNames(node.argument, names)
      break
    case 'AssignmentPattern':
      patternNames(node.left, names)
      break
  }
  return names
}

/** Names declared in a function (its parameters and body, not nested functions). */
function declaredIn(fn: any) {
  const names = new Set<string>()
  for (const param of fn.params)
    patternNames(param).forEach((n) => names.add(n))
  const visit = (node: any) => {
    if (!node || typeof node.type !== 'string') return
    if (node.type === 'VariableDeclaration') {
      for (const d of node.declarations)
        patternNames(d.id).forEach((n) => names.add(n))
    } else if (
      node.type === 'FunctionDeclaration' ||
      node.type === 'ClassDeclaration'
    ) {
      if (node.id) names.add(node.id.name)
      return
    } else if (node.type === 'CatchClause' && node.param) {
      patternNames(node.param).forEach((n) => names.add(n))
    }
    if (isFunction(node)) return
    for (const key of Object.keys(node)) {
      const child = node[key]
      if (Array.isArray(child)) child.forEach(visit)
      else if (child && typeof child.type === 'string') visit(child)
    }
  }
  visit(fn.body)
  return names
}

/**
 * Rewrites the references to page names inside `fn` (`state` -> `this.state`),
 * leaving the names its scopes declare.
 */
function rewrite(
  s: MagicString,
  fn: any,
  pageNames: Map<string, string>,
  outer = new Set<string>(),
) {
  const shadowed = new Set([...outer, ...declaredIn(fn)])
  const visit = (node: any, parent: any) => {
    if (!node || typeof node.type !== 'string') return
    if (isFunction(node) || node.type === 'FunctionDeclaration') {
      if (node !== fn) {
        rewrite(s, node, pageNames, shadowed)
        return
      }
    }
    if (
      node.type === 'Identifier' &&
      pageNames.has(node.name) &&
      !shadowed.has(node.name)
    ) {
      const target = pageNames.get(node.name)!
      if (
        parent?.type === 'Property' &&
        parent.shorthand &&
        parent.value === node
      ) {
        s.overwrite(node.start, node.end, `${node.name}: ${target}`)
      } else if (
        !(
          parent?.type === 'MemberExpression' &&
          parent.property === node &&
          !parent.computed
        ) &&
        !(
          parent?.type === 'Property' &&
          parent.key === node &&
          !parent.computed
        ) &&
        !(parent?.type === 'MethodDefinition' && parent.key === node)
      ) {
        s.overwrite(node.start, node.end, target)
      }
      return
    }
    for (const key of Object.keys(node)) {
      if (key === 'parent') continue
      const child = node[key]
      if (Array.isArray(child)) child.forEach((c) => visit(c, node))
      else if (child && typeof child.type === 'string') visit(child, node)
    }
  }
  visit(fn.body, fn)
}

/** A function node as a function expression source (`function (a) {}`). */
function functionValue(s: MagicString, node: any) {
  if (node.type !== 'ArrowFunctionExpression')
    return s.slice(node.start, node.end)
  const params = node.params.length
    ? s.slice(node.params[0].start, node.params[node.params.length - 1].end)
    : ''
  const body =
    node.body.type === 'BlockStatement'
      ? s.slice(node.body.start, node.body.end)
      : `{ return ${s.slice(node.body.start, node.body.end)} }`
  return `${node.async ? 'async ' : ''}function (${params}) ${body}`
}

const indentOf = (code: string, pos: number) =>
  code.slice(code.lastIndexOf('\n', pos - 1) + 1, pos).match(/^\s*/)![0]

function transform(_id: string, code: string): SourceResult {
  const program = parseProgram(code)
  const page = pageFunction(program)
  if (!page) {
    throw new Error(
      'The source must be `export default function Page(props) { ... }`',
    )
  }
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
      }
      continue
    }
    fail(
      "Only the page function and the imports of 'react' (useState, useEffect) and 'lowcode' (usePage) are supported",
      code,
      node,
    )
  }

  // Page names and what they are in the renderer (`this.<name>`)
  const pageNames = new Map<string, string>()
  const propsParam = page.params[0]
  if (propsParam) {
    if (propsParam.type !== 'Identifier' || page.params.length > 1) {
      fail('The page function takes one parameter, `props`', code, propsParam)
    }
    pageNames.set(propsParam.name, 'this.props')
  }

  const result: SourceResult = { state: {}, methods: {}, lifeCycles: {} }
  const functions: [string, any][] = []
  let effect: any = null
  const s = new MagicString(code)

  for (const stmt of page.body.body) {
    if (stmt.type === 'FunctionDeclaration') {
      functions.push([stmt.id.name, stmt])
      pageNames.set(stmt.id.name, `this.${stmt.id.name}`)
      continue
    }
    if (stmt.type === 'VariableDeclaration' && stmt.declarations.length === 1) {
      const [{ id, init }] = stmt.declarations
      if (callOf(init, 'useState') && id.type === 'ArrayPattern') {
        const [stateId, setterId] = id.elements
        if (stateId?.type === 'Identifier')
          pageNames.set(stateId.name, 'this.state')
        if (setterId?.type === 'Identifier')
          pageNames.set(setterId.name, 'this.setState')
        const initial = init.arguments[0]
        if (initial && initial.type !== 'ObjectExpression') {
          fail('`useState` takes the state object', code, initial)
        }
        if (initial) {
          result.state = parseObjectExpression(
            s,
            initial,
          ) as SourceResult['state']
        }
        continue
      }
      if (callOf(init, 'usePage') && id.type === 'ObjectPattern') {
        for (const prop of id.properties) {
          if (
            prop.type !== 'Property' ||
            prop.computed ||
            prop.value.type !== 'Identifier'
          ) {
            fail('Destructure the names of `usePage()`', code, prop)
          }
          const key =
            prop.key.type === 'Identifier' ? prop.key.name : prop.key.value
          pageNames.set(prop.value.name, `this.${key}`)
        }
        continue
      }
      if (id.type === 'Identifier' && isFunction(init)) {
        functions.push([id.name, init])
        pageNames.set(id.name, `this.${id.name}`)
        continue
      }
    }
    if (
      stmt.type === 'ExpressionStatement' &&
      callOf(stmt.expression, 'useEffect')
    ) {
      const [callback, deps] = stmt.expression.arguments
      if (
        !isFunction(callback) ||
        deps?.type !== 'ArrayExpression' ||
        deps.elements.length
      ) {
        fail(
          'Only `useEffect(() => { ... }, [])` (on mount, its returned function on unmount) is supported',
          code,
          stmt,
        )
      }
      if (effect) fail('Write the mount code in one `useEffect`', code, stmt)
      effect = { stmt, callback }
      continue
    }
    if (stmt.type === 'ReturnStatement') {
      fail(
        'The page renders its schema: no `return` in the page function',
        code,
        stmt,
      )
    }
    const call =
      stmt.type === 'VariableDeclaration'
        ? stmt.declarations[0]?.init
        : stmt.expression
    fail(
      callOf(call)
        ? `\`${call.callee.name}\` is not supported: use useState, useEffect, usePage and functions`
        : 'Only useState, usePage, one useEffect and functions are supported in the page function',
      code,
      stmt,
    )
  }

  for (const [name, node] of functions) {
    rewrite(s, node, pageNames)
    result.methods[name] = { type: 'JSFunction', value: functionValue(s, node) }
  }

  if (effect) {
    const { stmt, callback } = effect
    rewrite(s, callback, pageNames)
    const body = callback.body
    if (body.type !== 'BlockStatement') {
      result.lifeCycles.componentDidMount = {
        type: 'JSFunction',
        value: `function () { ${s.slice(body.start, body.end)} }`,
      }
    } else {
      const last = body.body[body.body.length - 1]
      const cleanup =
        last?.type === 'ReturnStatement' && isFunction(last.argument)
          ? last
          : null
      const end = cleanup ? cleanup.start : body.end - 1
      const inner = s.slice(body.start + 1, end).trimEnd()
      result.lifeCycles.componentDidMount = {
        type: 'JSFunction',
        value: `function () {${inner}\n${indentOf(code, stmt.start)}}`,
      }
      if (cleanup) {
        result.lifeCycles.componentWillUnmount = {
          type: 'JSFunction',
          value: functionValue(s, cleanup.argument),
        }
      }
    }
  }
  return result
}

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

/** `this.<name>` of saved code as the names of the page function. */
function fromThis(code: string, used: Set<string>) {
  return code.replace(/\bthis\.([A-Za-z_$][\w$]*)/g, (_, name: string) => {
    used.add(name)
    return name
  })
}

/** The statements of a saved function body, indented by `indent`. */
function bodyOf(value: string, indent: string) {
  const inner = value.slice(value.indexOf('{') + 1, value.lastIndexOf('}'))
  const lines = inner
    .split('\n')
    .filter((line, i, all) => line.trim() || (i > 0 && i < all.length - 1))
  const depths = lines
    .filter((l) => l.trim())
    .map((l) => l.length - l.trimStart().length)
  const depth = depths.length ? Math.min(...depths) : 0
  return lines
    .map((line) => (line.trim() ? indent + line.slice(depth) : ''))
    .join('\n')
}

function valueCode(value: unknown): string {
  if (isJSExpression(value) || isJSFunction(value)) return value.value
  return JSON.stringify(value, null, 2) ?? 'undefined'
}

const CONTEXT_EXCLUDED = new Set(['state', 'setState', 'props'])

function initialCode(schema: IPublicTypeRootSchema) {
  const used = new Set<string>()
  const state = schema.state ?? (schema.methods ? {} : NEW_PAGE_STATE)
  const stateLines = Object.entries(state).map(
    ([key, value]) =>
      `    ${/^[A-Za-z_$][\w$]*$/.test(key) ? key : JSON.stringify(key)}: ${reindent(valueCode(value), '    ')},`,
  )
  const members: string[] = []

  const { componentDidMount: mount, componentWillUnmount: unmount } =
    (schema.lifeCycles ?? {}) as Record<string, unknown>
  if (isJSFunction(mount) || isJSFunction(unmount)) {
    const lines = ['  useEffect(() => {']
    if (isJSFunction(mount))
      lines.push(fromThis(bodyOf(mount.value, '    '), used))
    if (isJSFunction(unmount)) {
      lines.push(
        `    return () => {\n${fromThis(bodyOf(unmount.value, '      '), used)}\n    };`,
      )
    }
    lines.push('  }, []);')
    members.push(lines.filter(Boolean).join('\n'))
  }

  const methodNames = Object.keys(schema.methods ?? {})
  for (const [name, value] of Object.entries(schema.methods ?? {})) {
    if (!isJSFunction(value)) continue
    const match = value.value.match(/^\s*(async\s+)?function\s*\*?\s*[\w$]*\s*/)
    const rest = match ? value.value.slice(match[0].length) : value.value
    members.push(
      `  ${reindent(fromThis(`${match?.[1] ?? ''}function ${name}${rest}`, used), '  ')}`,
    )
  }

  const context = [...used]
    .filter(
      (name) => !CONTEXT_EXCLUDED.has(name) && !methodNames.includes(name),
    )
    .sort()
  const head = [
    `  const [state, setState] = useState({\n${stateLines.join('\n')}\n  });`,
    ...(context.length
      ? [`  const { ${context.join(', ')} } = usePage();`]
      : []),
  ]
  const imports = [
    `import { ${members.some((m) => m.startsWith('  useEffect')) ? 'useEffect, ' : ''}useState } from 'react';`,
    ...(context.length ? ["import { usePage } from 'lowcode';"] : []),
  ]
  return `${imports.join('\n')}\n\nexport default function Page(props) {\n${[head.join('\n'), ...members].join('\n\n')}\n}\n`
}

function insertFunction(code: string, params: FunctionEventParams) {
  const { functionName: name, template } = params
  const page = pageFunction(parseProgram(code))
  if (!page) return code
  const declared = page.body.body.some(
    (stmt: any) =>
      (stmt.type === 'FunctionDeclaration' && stmt.id.name === name) ||
      (stmt.type === 'VariableDeclaration' &&
        stmt.declarations.some(
          (d: any) => d.id.type === 'Identifier' && d.id.name === name,
        )),
  )
  if (declared) return code
  const source = (template ?? `${name}() {\n}`).trim()
  const fn = /^(async\s+)?function\b/.test(source)
    ? source
    : source.replace(/^(async\s+)?/, (async) => `${async}function `)
  const method = fn
    .split('\n')
    .map((line) => (line ? `  ${line}` : line))
    .join('\n')
  const s = new MagicString(code)
  s.appendLeft(page.body.end - 1, `\n${method}\n`)
  return s.toString()
}

export const react: Framework = {
  initialCode,
  transform,
  insertFunction,
  loadTypes: async () => [
    { path: 'file:///node_modules/@types/react/index.d.ts', content: TYPES },
  ],
  globals: { react: 'React' },
}
