import MagicString from 'magic-string'
import { getPropName } from '../components/JsEditor/parse'
import {
  addProperties,
  importName,
  indentLines,
  indentOf,
  parseModule,
  walk,
} from './source'
import type { BlockCode } from './types'

function fail(message: string, code: string, node: { start: number }): never {
  const line = code.slice(0, node.start).split('\n').length
  throw new Error(`${message} (line ${line})`)
}

/** The options object of the page component. */
function componentOptions(program: any, code: string) {
  const exported = program.body.find(
    (node: any) => node.type === 'ExportDefaultDeclaration',
  )?.declaration
  const options =
    exported?.type === 'CallExpression' &&
    exported.callee.name === 'defineComponent'
      ? exported.arguments[0]
      : exported
  if (options?.type !== 'ObjectExpression') {
    throw new Error(
      'The source must be `export default defineComponent({ ... })`',
    )
  }
  const spread = options.properties.find((p: any) => p.type !== 'Property')
  if (spread) fail('Spread component options are not supported', code, spread)
  return options
}

/** The last statement of `setup()`: its only `return`, of an object literal. */
function setupReturn(setup: any, code: string) {
  const message = '`setup()` must end with its only `return { ... }`'
  if (
    !/Function/.test(setup.value.type) ||
    setup.value.body.type !== 'BlockStatement'
  ) {
    fail(message, code, setup)
  }
  const { body } = setup.value.body
  const last = body[body.length - 1]
  if (last?.argument?.type !== 'ObjectExpression') fail(message, code, setup)
  walk(setup.value.body, (node) => {
    if (/Function/.test(node.type)) return false
    if (node.type === 'ReturnStatement' && node !== last) {
      fail(message, code, node)
    }
  })
  return last
}

/** Where code goes before the last statement of a body and its comments. */
function beforeLast(code: string, body: any) {
  const last = body.body[body.body.length - 1]
  const previous = body.body[body.body.length - 2]
  const from: number = previous ? previous.end : body.start + 1
  const gap = code.slice(from, last.start)
  // The rest of the previous statement's line, comments included
  const rest = gap.match(/^(?:[^\n/]|\/\*[\s\S]*?\*\/|\/\/[^\n]*)*\n/)
  return rest ? from + rest[0].length : last.start
}

/**
 * Adds a block to a Vue component: its state as `reactive()` and its
 * functions in `setup()`, which returns them (an Options API component gets
 * a `setup()`).
 */
export function insertBlock(code: string, name: string, block: BlockCode) {
  const program = parseModule(code)
  const options = componentOptions(program, code)
  const s = new MagicString(code)
  const setup = options.properties.find(
    (prop: any) => !prop.computed && getPropName(prop.key) === 'setup',
  )
  const returned = setup && setupReturn(setup, code)

  // The page's own `reactive`, when that is not Vue's
  let taken = false
  walk(program, (node) => {
    if (node.type === 'Identifier' && node.name === 'reactive') taken = true
  })
  const reactive = importName(
    s,
    program,
    'vue',
    'reactive',
    taken ? `${name}Reactive` : 'reactive',
  )

  const functions = block.functions.map((source) => source.trim())
  const names = [
    name,
    ...functions.map((source) => parseModule(source).body[0].id.name),
  ]
  const statements = (indent: string) =>
    [`const ${name} = ${reactive}(${indentLines(block.state, indent)});`]
      .concat(functions.map((source) => indentLines(source, indent)))
      .map((source) => `${indent}${source}\n`)
      .join('\n')

  if (returned) {
    const { body } = setup.value
    const at = beforeLast(code, body)
    const first = body.body[0] === returned
    if (at === returned.start) {
      // On the line of the statement before, or of the brace
      const alone = !code.slice(code.lastIndexOf('\n', at) + 1, at).trim()
      const indent = indentOf(code, at)
      s.appendLeft(
        at,
        alone
          ? `${statements(indent).slice(indent.length)}\n${indent}`
          : `\n${statements(`${indent}  `)}\n${indent}  `,
      )
    } else {
      const blank = /^[^\S\n]*\n/.test(code.slice(at))
      s.appendLeft(
        at,
        `${first ? '' : '\n'}${statements(indentOf(code, returned.start))}${blank ? '' : '\n'}`,
      )
    }
    addProperties(s, code, returned.argument, names)
    return s.toString()
  }

  const first = options.properties[0]
  const lines = first && code.slice(options.start, first.start).includes('\n')
  const base = indentOf(code, options.start)
  const indent = lines ? indentOf(code, first.start) : `${base}  `
  const deeper = indent + (indent.startsWith('\t') ? '\t' : '  ')
  // First, so that the comments of the other options stay with them
  s.appendLeft(
    options.start + 1,
    `\n${indent}setup() {\n${statements(deeper)}\n${deeper}return { ${names.join(', ')} };\n${indent}},${
      lines ? '' : `\n${first ? indent : base}`
    }`,
  )
  return s.toString()
}
