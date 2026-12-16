import MagicString from 'magic-string'
import type { ComponentResolver, ResolvedComponent } from '../components'
import type { AstNode } from '../expression'
import { CONTEXT_KEYS, parseModule } from '../expression'
import type { Root } from '../framework'
import {
  componentImports,
  dataSourceCode,
  freeName,
  pageDataSource,
} from '../script'
import { reactInitialCode } from './initial-code'
import { JsxBuilder } from './jsx'

export interface ReactPageInput {
  root: Root
  /** Name of the function component. */
  component: string
  resolver: ComponentResolver
  /** Import path of the generated `src/lowcode` from this file. */
  contextImport: string
  /** Import path of the root's CSS file, if it has one. */
  css?: string
  warn: (message: string) => void
}

export interface ReactPageResult {
  code: string
  /** Components the JSX uses, by tag. */
  components: Map<string, ResolvedComponent>
}

const isFunction = (node: AstNode | null | undefined) =>
  node?.type === 'ArrowFunctionExpression' ||
  node?.type === 'FunctionExpression'

const callOf = (node: AstNode | null | undefined, name: string) =>
  node?.type === 'CallExpression' &&
  node.callee.type === 'Identifier' &&
  node.callee.name === name

const specifier = (imported: string, local: string) =>
  imported === local ? imported : `${imported} as ${local}`

/** The `export default function Page(props) {}` of a program. */
function pageFunction(program: AstNode): AstNode | null {
  for (const node of program.body as AstNode[]) {
    if (
      node.type === 'ExportDefaultDeclaration' &&
      node.declaration.type === 'FunctionDeclaration'
    ) {
      return node.declaration
    }
  }
  return null
}

/** The source panel's code of the root, or the code written from its schema. */
function sourceOf(root: Root, warn: (message: string) => void) {
  const origin = root.meta?.originCode
  if (typeof origin === 'string' && origin.trim()) {
    try {
      const program = parseModule(origin)
      const fn = pageFunction(program)
      if (fn) return { code: origin, program, fn }
    } catch {}
    warn(
      'The source code is not a function component (`export default function Page(props)`); written from the schema',
    )
  }
  const code = reactInitialCode(root)
  const program = parseModule(code)
  return { code, program, fn: pageFunction(program) as AstNode }
}

/**
 * A function component of a root: the source panel's code (or the code
 * written from `state` / `methods` / `lifeCycles`) with `useState` and
 * `usePage` from `src/lowcode`, `usePage` given the data sources and the page
 * scope, the component imports and `return (<JSX />)`.
 */
export function reactPage(input: ReactPageInput): ReactPageResult {
  const { root, warn } = input
  // Written by the Vue source only
  if (Object.keys(root.computed ?? {}).length || root.watch?.length) {
    warn('`computed` and `watch` of the schema are not written for React')
  }
  const { code, program, fn } = sourceOf(root, warn)
  const s = new MagicString(code)

  // `useState` of src/lowcode merges updates like the renderer's setState;
  // `lowcode` is src/lowcode
  let useStateName = 'useState'
  let usePageName = 'usePage'
  let importsUseState = false
  let importsFragment = false
  let lowcodeImport: AstNode | undefined
  for (const node of program.body as AstNode[]) {
    if (node.type !== 'ImportDeclaration') continue
    const from = node.source.value
    if (from !== 'react' && from !== 'lowcode') continue
    const kept: string[] = []
    for (const spec of node.specifiers as AstNode[]) {
      const imported = spec.imported?.name ?? spec.imported?.value
      if (imported === 'useState') {
        useStateName = spec.local.name
        importsUseState = true
      } else if (from === 'lowcode') {
        if (imported === 'usePage') usePageName = spec.local.name
      } else {
        if (imported === 'Fragment' && spec.local.name === 'Fragment')
          importsFragment = true
        kept.push(code.slice(spec.start, spec.end))
      }
    }
    if (from === 'lowcode') {
      // Replaced by the import of src/lowcode below
      lowcodeImport = node
    } else if (kept.length) {
      s.overwrite(
        node.start,
        node.end,
        `import { ${kept.join(', ')} } from 'react';`,
      )
    } else {
      s.remove(node.start, node.end)
    }
  }

  const [param] = fn.params as AstNode[]
  let propsName: string | undefined =
    param?.type === 'Identifier' ? param.name : undefined
  if (param?.type === 'ObjectPattern') {
    // The declared props: the page keeps all for its expressions, under
    // another name when the code has a `props` (`{ title, ...props }`)
    propsName = freeName(code, 'props')
    s.overwrite(param.start, param.end, propsName)
    s.appendLeft(
      fn.body.start + 1,
      `\n  const ${code.slice(param.start, param.end)} = ${propsName};`,
    )
  } else if (!param) {
    s.appendLeft(code.indexOf('(', fn.id.end) + 1, 'props')
    propsName = 'props'
  }

  // The names of the page in the function: state, functions, page context
  let stateStmt: AstNode | undefined
  let stateName: string | undefined
  let setterName: string | undefined
  let pageStmt: AstNode | undefined
  let pageId: AstNode | undefined
  const context = new Map<string, string>()
  const functions = new Set<string>()
  for (const stmt of fn.body.body as AstNode[]) {
    if (stmt.type === 'FunctionDeclaration') {
      functions.add(stmt.id.name)
    } else if (
      stmt.type === 'ExpressionStatement' &&
      callOf(stmt.expression, usePageName)
    ) {
      pageStmt = stmt
    } else if (stmt.type === 'VariableDeclaration') {
      for (const { id, init } of stmt.declarations as AstNode[]) {
        if (callOf(init, useStateName) && id.type === 'ArrayPattern') {
          stateStmt = stmt
          const [state, setter] = id.elements as (AstNode | null)[]
          if (state?.type === 'Identifier') stateName = state.name
          if (setter?.type === 'Identifier') setterName = setter.name
        } else if (callOf(init, usePageName)) {
          pageStmt = stmt
          pageId = id
          if (id.type === 'ObjectPattern') {
            for (const prop of id.properties as AstNode[]) {
              if (
                prop.type === 'Property' &&
                !prop.computed &&
                prop.value.type === 'Identifier'
              ) {
                const key = prop.key.name ?? prop.key.value
                context.set(key, prop.value.name)
              }
            }
          }
        } else if (id.type === 'Identifier' && isFunction(init)) {
          functions.add(id.name)
        }
      }
    }
  }

  const added: string[] = []
  const rest = (pageId?.properties as AstNode[] | undefined)?.find(
    (p) => p.type === 'RestElement' && p.argument.type === 'Identifier',
  )
  const pageObject =
    pageId?.type === 'Identifier' ? pageId.name : rest?.argument.name
  const resolve = (name: string): string | null => {
    if (name === 'state') return stateName ?? null
    if (name === 'setState') return setterName ?? null
    if (name === 'props') return propsName ?? null
    if (functions.has(name)) return name
    if (!CONTEXT_KEYS.includes(name)) return null
    const local = context.get(name)
    if (local) return local
    if (pageObject) return `${pageObject}.${name}`
    if (!added.includes(name)) added.push(name)
    return name
  }
  const builder = new JsxBuilder(input.resolver, resolve, warn)
  const jsx = builder.root(root)
  // The page function is not named like a component it renders
  s.overwrite(
    fn.id.start,
    fn.id.end,
    builder.components.has(input.component)
      ? `${input.component}Page`
      : input.component,
  )

  // usePage after the state it reads: the data sources and the page scope
  const dataSource = pageDataSource(root, warn)
  const config = dataSource.length
    ? `{ dataSource: ${dataSourceCode(dataSource)} }`
    : '{}'
  const usesPage = !!pageStmt || dataSource.length > 0 || added.length > 0
  if (usesPage) {
    let binding = added.length ? `{ ${added.join(', ')} }` : ''
    if (pageId?.type === 'ObjectPattern') {
      const props = (pageId.properties as AstNode[])
        .filter((p) => p !== rest)
        .map((p) => code.slice(p.start, p.end))
      const restCode = rest ? [code.slice(rest.start, rest.end)] : []
      binding = `{ ${[...props, ...added, ...restCode].join(', ')} }`
    } else if (pageId) {
      binding = code.slice(pageId.start, pageId.end)
    }
    if (pageStmt) s.remove(pageStmt.start, pageStmt.end)
    const scope = (
      [
        ['state', stateName],
        ['setState', setterName],
        ['props', propsName],
      ] as const
    )
      .filter(([, local]) => local)
      .map(([key, local]) => (key === local ? key : `${key}: ${local}`))
    const call = `${usePageName}(${config}, { ${scope.join(', ')} })`
    s.appendLeft(
      stateStmt ? stateStmt.end : fn.body.start + 1,
      `\n  ${binding ? `const ${binding} = ${call}` : call};`,
    )
  }

  s.appendLeft(fn.body.end - 1, `\n  return (\n    ${jsx}\n  );\n`)

  const lowcode = [
    ...(config.includes('expression(') ? ['expression'] : []),
    ...(usesPage ? [specifier('usePage', usePageName)] : []),
    ...(importsUseState || stateStmt
      ? [specifier('useState', useStateName)]
      : []),
  ]
  const { imports, statements } = componentImports(builder.components)
  const lowcodeLine = lowcode.length
    ? `import { ${lowcode.join(', ')} } from '${input.contextImport}';`
    : ''
  if (lowcodeImport)
    s.overwrite(lowcodeImport.start, lowcodeImport.end, lowcodeLine)
  const header = [
    ...(builder.usesFragment && !importsFragment
      ? ["import { Fragment } from 'react';"]
      : []),
    ...(lowcodeLine && !lowcodeImport ? [lowcodeLine] : []),
    ...imports.map((line) => `${line};`),
    ...(input.css ? [`import '${input.css}';`] : []),
    ...(statements.length ? ['', ...statements.map((line) => `${line};`)] : []),
  ].join('\n')
  const lastImport = (program.body as AstNode[])
    .filter((node) => node.type === 'ImportDeclaration')
    .pop()
  if (header && lastImport) s.appendRight(lastImport.end, `\n${header}`)
  else if (header) s.prepend(`${header}\n\n`)

  return { code: s.toString(), components: builder.components }
}
