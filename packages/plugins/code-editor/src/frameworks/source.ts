import { parse } from 'acorn'
import type MagicString from 'magic-string'

/** The source of a program; `Program` of the module. */
export const parseModule = (code: string): any =>
  parse(code, { ecmaVersion: 'latest', sourceType: 'module' })

/** Calls `visit` with every node below (and with) `node`; `false` skips its children. */
export function walk(node: any, visit: (node: any) => boolean | void) {
  if (!node || typeof node.type !== 'string') return
  if (visit(node) === false) return
  for (const value of Object.values(node)) {
    if (Array.isArray(value)) value.forEach((child) => walk(child, visit))
    else walk(value, visit)
  }
}

/** The indentation of the line of `pos`. */
export const indentOf = (code: string, pos: number) =>
  code.slice(code.lastIndexOf('\n', pos - 1) + 1, pos).match(/^\s*/)![0]

/**
 * Indents the lines of `source` after the first one, except those inside a
 * template literal.
 */
export function indentLines(source: string, indent: string) {
  const templates: [number, number][] = []
  // Parentheses: an object literal is an expression, a function stays one
  walk(parseModule(`(${source})`), (node) => {
    if (node.type === 'TemplateElement') templates.push([node.start, node.end])
  })
  return source.replace(/\n(?!\n|$)/g, (newline, at: number) =>
    // one parenthesis before
    templates.some(([start, end]) => start <= at + 1 && at + 1 < end)
      ? newline
      : newline + indent,
  )
}

/**
 * Makes `name` of `from` available to the module, as `alias` when that is
 * given; returns what it is called there.
 */
export function importName(
  s: MagicString,
  program: any,
  from: string,
  name: string,
  alias = name,
): string {
  const specifiers: any[] = program.body
    .filter(
      (node: any) =>
        node.type === 'ImportDeclaration' && node.source.value === from,
    )
    .flatMap((node: any) => node.specifiers)
  const imported = specifiers.find(
    (spec) => spec.type === 'ImportSpecifier' && spec.imported.name === name,
  )
  if (imported) return imported.local.name
  const namespace = specifiers.find(
    (spec) => spec.type === 'ImportNamespaceSpecifier',
  )
  if (namespace) return `${namespace.local.name}.${name}`
  const spec = alias === name ? name : `${name} as ${alias}`
  const named = specifiers.filter((spec) => spec.type === 'ImportSpecifier')
  if (named.length > 0) {
    s.appendLeft(named[named.length - 1].end, `, ${spec}`)
    return alias
  }
  const statement = `import { ${spec} } from '${from}';\n`
  const first = program.body.find(
    (node: any) => node.type === 'ImportDeclaration',
  )
  if (first) s.appendLeft(first.start, statement)
  else s.prepend(`${statement}\n`)
  return alias
}

/** Adds properties (their sources) at the end of an object literal. */
export function addProperties(
  s: MagicString,
  code: string,
  object: any,
  properties: string[],
) {
  const last = object.properties[object.properties.length - 1]
  if (!last) {
    s.appendLeft(object.start + 1, ` ${properties.join(', ')} `)
    return
  }
  const separator = code.slice(object.start, last.start).includes('\n')
    ? `,\n${indentOf(code, last.start)}`
    : ', '
  s.appendLeft(
    last.end,
    properties.map((property) => separator + property).join(''),
  )
}

const lineOf = (code: string, pos: number) =>
  code.slice(0, pos).split('\n').length

export function fail(
  message: string,
  code: string,
  node: { start: number },
): never {
  throw new Error(`${message} (line ${lineOf(code, node.start)})`)
}

export function parseProgram(code: string) {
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

export const isFunction = (node: any) =>
  node?.type === 'ArrowFunctionExpression' ||
  node?.type === 'FunctionExpression'

/** `name(...)` with an identifier callee. */
export const callOf = (node: any, name?: string) =>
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
export function declaredIn(fn: any) {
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
 * What a name of the page code is in the renderer: `this.<...>`, or, for a
 * ref, what its `.value` is.
 */
export type PageName = string | { value: string }

/**
 * Rewrites the references to page names inside `fn` (`state` -> `this.state`),
 * leaving the names its scopes declare.
 */
export function rewrite(
  s: MagicString,
  fn: any,
  pageNames: Map<string, PageName>,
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
      // A name of a member or a key is no reference
      if (
        (parent?.type === 'MemberExpression' &&
          parent.property === node &&
          !parent.computed) ||
        (parent?.type === 'Property' &&
          parent.key === node &&
          !parent.computed) ||
        (parent?.type === 'MethodDefinition' && parent.key === node)
      ) {
        return
      }
      const name = pageNames.get(node.name)!
      if (typeof name !== 'string') {
        // A ref: its `.value` is the page name
        if (
          parent?.type === 'MemberExpression' &&
          parent.object === node &&
          !parent.computed &&
          parent.property.name === 'value'
        ) {
          s.overwrite(parent.start, parent.end, name.value)
          return
        }
        fail(`Read \`${node.name}.value\``, s.original, node)
      }
      if (
        parent?.type === 'Property' &&
        parent.shorthand &&
        parent.value === node
      ) {
        s.overwrite(node.start, node.end, `${node.name}: ${name}`)
      } else {
        s.overwrite(node.start, node.end, name)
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
export function functionValue(s: MagicString, node: any) {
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
