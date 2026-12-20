import { isJSExpression, isJSFunction } from '@cdlab996/lowcode-protocol'
import type { RootSchema } from '../script'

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

/**
 * `this.<name>` of saved code as the names of the page function; the
 * declared props are names of their own.
 */
function fromThis(code: string, used: Set<string>, declared: string[] = []) {
  return code.replace(
    /\bthis\.([A-Za-z_$][\w$]*)(?:\.([A-Za-z_$][\w$]*))?/g,
    (match, name: string, member?: string) => {
      if (name === 'props' && member && declared.includes(member)) return member
      used.add(name)
      return match.slice('this.'.length)
    },
  )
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

/**
 * The parameter of the page function: the declared props destructured,
 * the other props as `...props` when the code reads them.
 */
function paramOf(declared: string[], used: Set<string>) {
  if (!declared.length) return 'props'
  return `{ ${[...declared, ...(used.has('props') ? ['...props'] : [])].join(', ')} }`
}

const CONTEXT_EXCLUDED = new Set(['state', 'setState', 'props'])

/**
 * The function component source of a root schema without source code, as
 * the React source panel writes it: `useState` with the state, the mount
 * `useEffect` (its cleanup on unmount), `usePage()` with the page context
 * the code uses and a function per method; `this.<name>` becomes `<name>`.
 */
export function reactInitialCode(
  schema: Pick<RootSchema, 'state' | 'methods' | 'lifeCycles' | 'meta'>,
) {
  const used = new Set<string>()
  const declared = Array.isArray(schema.meta?.props) ? schema.meta.props : []
  const state = schema.state ?? {}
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
      lines.push(fromThis(bodyOf(mount.value, '    '), used, declared))
    if (isJSFunction(unmount)) {
      lines.push(
        `    return () => {\n${fromThis(bodyOf(unmount.value, '      '), used, declared)}\n    };`,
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
      `  ${reindent(fromThis(`${match?.[1] ?? ''}function ${name}${rest}`, used, declared), '  ')}`,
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
  return `${imports.join('\n')}\n\nexport default function Page(${paramOf(declared, used)}) {\n${[head.join('\n'), ...members].join('\n\n')}\n}\n`
}
