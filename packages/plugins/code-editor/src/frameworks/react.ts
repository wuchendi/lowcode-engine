import { reactInitialCode } from '@cdlab996/lowcode-code-generator/source'
import type { IPublicTypeRootSchema } from '@cdlab996/lowcode-types'
import { parse } from 'acorn'
import MagicString from 'magic-string'
import type { FunctionEventParams } from '../components/JsEditor/insert'
import { parseObjectExpression } from '../components/JsEditor/parse'
import { importName, indentLines, indentOf, parseModule } from './source'
import type { BlockCode, Framework, SourceResult } from './types'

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

function requirePage(program: any) {
  const page = pageFunction(program)
  if (!page) {
    throw new Error(
      'The source must be `export default function Page(props) { ... }`',
    )
  }
  return page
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

function transform(_id: string, code: string): SourceResult {
  const program = parseProgram(code)
  const page = requirePage(program)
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
  // The names destructured from the parameter are the declared props
  let declared: string[] | undefined
  if (page.params.length > 1) {
    fail('The page function takes one parameter, `props`', code, propsParam)
  }
  if (propsParam?.type === 'Identifier') {
    pageNames.set(propsParam.name, 'this.props')
  } else if (propsParam?.type === 'ObjectPattern') {
    declared = []
    for (const prop of propsParam.properties) {
      // The other props
      if (prop.type === 'RestElement' && prop.argument.type === 'Identifier') {
        pageNames.set(prop.argument.name, 'this.props')
        continue
      }
      if (prop.type === 'Property' && prop.value.type === 'AssignmentPattern') {
        fail('Props take no default values here', code, prop)
      }
      if (
        prop.type !== 'Property' ||
        prop.computed ||
        prop.value.type !== 'Identifier'
      ) {
        fail('Destructure the names of the props', code, prop)
      }
      const key =
        prop.key.type === 'Identifier' ? prop.key.name : prop.key.value
      declared.push(key)
      pageNames.set(prop.value.name, `this.props.${key}`)
    }
  } else if (propsParam) {
    fail('The page function takes `props` or destructures it', code, propsParam)
  }

  const result: SourceResult = {
    state: {},
    methods: {},
    lifeCycles: {},
    meta: { props: declared },
  }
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

/**
 * Renames the free names of a block function (`names`: from -> to). Its own
 * local names that would capture a new name get the block's prefix.
 */
function renameFree(
  source: string,
  prefix: string,
  names: Map<string, string>,
) {
  if (names.size === 0) return source
  const s = new MagicString(source)
  const taken = new Set(names.values())
  const isFn = (node: any) =>
    isFunction(node) || node.type === 'FunctionDeclaration'

  const visitFunction = (fn: any, outer: Map<string, string>) => {
    const scope = new Map(outer)
    for (const local of declaredIn(fn)) {
      if (taken.has(local)) scope.set(local, `${prefix}${local}`)
      else scope.delete(local)
    }
    const visit = (node: any): void => {
      if (!node || typeof node.type !== 'string') return
      if (node !== fn && isFn(node)) {
        if (node.type === 'FunctionDeclaration') visit(node.id)
        visitFunction(node, scope)
        return
      }
      switch (node.type) {
        case 'Identifier': {
          const to = scope.get(node.name)
          if (to) s.overwrite(node.start, node.end, to)
          return
        }
        case 'MemberExpression':
          visit(node.object)
          if (node.computed) visit(node.property)
          return
        case 'Property':
        case 'MethodDefinition':
        case 'PropertyDefinition':
          if (node.computed) visit(node.key)
          if (node.shorthand) {
            const id =
              node.value.type === 'AssignmentPattern'
                ? node.value.left
                : node.value
            const to = scope.get(id.name)
            if (to) s.overwrite(id.start, id.end, `${id.name}: ${to}`)
            visit(node.value.right)
            return
          }
          visit(node.value)
          return
        case 'LabeledStatement':
          visit(node.body)
          return
        case 'BreakStatement':
        case 'ContinueStatement':
          return
      }
      for (const child of Object.values(node)) {
        if (Array.isArray(child)) child.forEach(visit)
        else visit(child)
      }
    }
    fn.params.forEach(visit)
    visit(fn.body)
  }
  for (const fn of parseModule(source).body) visitFunction(fn, names)
  return s.toString()
}

function insertBlock(code: string, name: string, block: BlockCode) {
  const program = parseProgram(code)
  const page = requirePage(program)
  const s = new MagicString(code)
  const statements: any[] = page.body.body
  const base = indentOf(code, page.body.start)
  const indent =
    statements.length > 0 &&
    code.slice(page.body.start, statements[0].start).includes('\n')
      ? indentOf(code, statements[0].start)
      : `${base}  `
  const deeper = indent + (indent.startsWith('\t') ? '\t' : '  ')

  // Names of the page: the state's are not to collide with them
  const pageNames = declaredIn(page)
  const free = (id: string, other: string) =>
    pageNames.has(id) ? `${name}${other}` : id
  const entry = (indent: string) =>
    `${name}: ${indentLines(block.state, indent)}`
  const object = `{\n${deeper}${entry(deeper)},\n${indent}}`

  // The page's state is the one `transform` reads: the last
  const states = statements
    .filter(
      (stmt) =>
        stmt.type === 'VariableDeclaration' &&
        stmt.declarations.length === 1 &&
        callOf(stmt.declarations[0].init, 'useState') &&
        stmt.declarations[0].id.type === 'ArrayPattern',
    )
    .map((stmt) => stmt.declarations[0])
  const state =
    [...states].reverse().find((d) => d.init.arguments.length > 0) ?? states[0]

  let stateName: string
  let setterName: string
  if (state) {
    const { id, init } = state
    const initial = init.arguments[0]
    if (initial && initial.type !== 'ObjectExpression') {
      fail('`useState` takes the state object', code, initial)
    }
    const [stateId, setterId] = id.elements
    for (const element of [stateId, setterId]) {
      if (element && element.type !== 'Identifier') {
        fail('Name the values of `useState` to add a block', code, element)
      }
    }
    stateName = stateId?.name ?? free('state', 'State')
    setterName = setterId?.name ?? free('setState', 'SetState')
    if (!stateId || !setterId) {
      s.overwrite(id.start, id.end, `[${stateName}, ${setterName}]`)
    }
    if (!initial) {
      s.appendLeft(init.end - 1, object)
    } else if (initial.properties.length === 0) {
      s.appendLeft(initial.start + 1, `\n${deeper}${entry(deeper)},\n${indent}`)
    } else {
      const last = initial.properties[initial.properties.length - 1]
      const own = indentOf(code, last.start)
      s.appendLeft(
        last.end,
        code.slice(initial.start, last.start).includes('\n')
          ? `,\n${own}${entry(own)}`
          : `, ${entry(own)}`,
      )
    }
  } else {
    stateName = free('state', 'State')
    setterName = free('setState', 'SetState')
    importName(s, program, 'react', 'useState')
    s.appendLeft(
      page.body.start + 1,
      `\n${indent}const [${stateName}, ${setterName}] = useState(${object});${
        code[page.body.start + 1] === '\n' && statements.length > 0 ? '\n' : ''
      }`,
    )
  }

  const names = new Map(
    [
      ['state', stateName],
      ['setState', setterName],
    ].filter(([from, to]) => from !== to) as [string, string][],
  )
  for (const source of block.functions) {
    const fn = renameFree(source.trim(), name, names)
    s.appendLeft(page.body.end - 1, `\n${indent}${indentLines(fn, indent)}\n`)
  }
  return s.toString()
}

/** A new page starts with a state to edit. */
const initialCode = (schema: IPublicTypeRootSchema) =>
  reactInitialCode(
    schema.state || schema.methods
      ? schema
      : { ...schema, state: NEW_PAGE_STATE },
  )

export const react: Framework = {
  initialCode,
  transform,
  insertFunction,
  insertBlock,
  loadTypes: async () => [
    { path: 'file:///node_modules/@types/react/index.d.ts', content: TYPES },
  ],
  globals: { react: 'React' },
}
