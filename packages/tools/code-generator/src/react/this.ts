import { parseExpressionAt } from 'acorn'
import MagicString from 'magic-string'
import type { AstNode } from '../expression'
import { walk } from '../expression'

/** The name in scope for `this.<name>`, or `null`. */
export type ThisResolver = (name: string) => string | null

/**
 * Rewrites `this.<name>` in a schema expression or function (whose `this` is
 * the page) to the names of a function component's scope. Nested `function`s
 * have their own `this` and are left alone. What cannot be mapped is kept and
 * reported. Returns `null` when the code does not parse.
 */
export function rewriteThisTo(
  code: string,
  resolve: ThisResolver,
  warn: (message: string) => void,
): string | null {
  const source = `(${code})`
  let ast: AstNode
  try {
    ast = parseExpressionAt(source, 0, {
      ecmaVersion: 'latest',
    }) as unknown as AstNode
  } catch {
    return null
  }
  const s = new MagicString(source)
  walk(ast, (node, parent) => {
    if (
      node !== ast &&
      (node.type === 'FunctionExpression' ||
        node.type === 'FunctionDeclaration')
    ) {
      return false
    }
    if (node.type !== 'ThisExpression') return
    if (
      parent?.type === 'MemberExpression' &&
      parent.object === node &&
      !parent.computed
    ) {
      const name = parent.property.name as string
      const target = resolve(name)
      if (target) s.overwrite(parent.start, parent.end, target)
      else warn(`\`this.${name}\` has no name in the component; kept`)
    } else {
      warn('`this` is not the page in a function component; kept')
    }
  })
  return s.toString().slice(1, -1).trim()
}
