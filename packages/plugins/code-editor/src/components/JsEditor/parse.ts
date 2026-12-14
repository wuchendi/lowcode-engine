import type {
  IPublicTypeJSExpression,
  IPublicTypeJSFunction,
} from '@cdlab996/lowcode-types'
import type MagicString from 'magic-string'

export function getPropName(propKey: any) {
  if (propKey.type === 'Identifier') {
    return propKey.name
  } else {
    return propKey.value
  }
}

export function parseFunction(
  s: MagicString,
  node: any,
): IPublicTypeJSFunction {
  const code = s.slice(node.start, node.end)
  let prefix = ''
  if (node.async) {
    prefix += 'async '
  }
  if (!code.startsWith('function')) {
    prefix += 'function '
  }
  return {
    type: 'JSFunction',
    value: prefix + code,
  }
}

export function parseExpression(
  s: MagicString,
  node: any,
): IPublicTypeJSExpression {
  return {
    type: 'JSExpression',
    value: s.slice(node.start, node.end),
  }
}

/** A value of the source as a schema value: literals as they are. */
export function parseValue(s: MagicString, node: any): unknown {
  if (node.type === 'FunctionExpression') return parseFunction(s, node)
  if (node.type === 'Literal') return node.value
  if (node.type === 'ObjectExpression') return parseObjectExpression(s, node)
  if (node.type === 'ArrayExpression') {
    return node.elements.map((element: any) =>
      element.type === 'ObjectExpression' ||
      element.type === 'FunctionExpression' ||
      element.type === 'Literal'
        ? parseValue(s, element)
        : parseExpression(s, element),
    )
  }
  return parseExpression(s, node)
}

export function parseObjectExpression(
  s: MagicString,
  node: any,
): Record<string, unknown> {
  const properties: Record<string, unknown> = {}
  for (const prop of node.properties) {
    properties[getPropName(prop.key)] = parseValue(s, prop.value)
  }
  return properties
}
