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
