import { withGlobalDataHandler } from '@cdlab996/lowcode-protocol'
import MagicString from 'magic-string'
import type { ResolvedComponent } from './components'
import type { AstNode } from './expression'
import { CONTEXT_KEYS, parseModule, walk } from './expression'
import { toCode } from './value'
import { vueInitialCode } from './vue/initial-code'

export interface RootSchema {
  componentName: string
  fileName?: string
  state?: Record<string, unknown>
  methods?: Record<string, unknown>
  lifeCycles?: Record<string, unknown>
  computed?: Record<string, unknown>
  watch?: unknown[]
  dataSource?: { list?: unknown[]; dataHandler?: unknown }
  meta?: { originCode?: unknown; props?: string[] }
}

/** The component options object of the default export. */
function findOptions(program: AstNode): AstNode | null {
  for (const node of program.body as AstNode[]) {
    if (node.type !== 'ExportDefaultDeclaration') continue
    const declaration = node.declaration as AstNode
    if (declaration.type === 'ObjectExpression') return declaration
    if (
      declaration.type === 'CallExpression' &&
      declaration.arguments[0]?.type === 'ObjectExpression'
    ) {
      return declaration.arguments[0]
    }
  }
  return null
}

const propName = (key: AstNode): string =>
  key.type === 'Identifier' ? key.name : key.value

function findProperty(options: AstNode, name: string): AstNode | undefined {
  return (options.properties as AstNode[]).find(
    (p) => p.type === 'Property' && !p.computed && propName(p.key) === name,
  )
}

export interface ScriptInput {
  root: RootSchema
  components: Map<string, ResolvedComponent>
  /** The template of the page: the page names it reads are returned. */
  template: string
  /** Import path of the generated `src/lowcode` from this file. */
  contextImport: string
  warn: (message: string) => void
}

export interface ScriptResult {
  script: string
  usesContext: boolean
}

/** Data source configuration as code: expressions are evaluated on the instance. */
export function dataSourceCode(list: unknown[]) {
  return toCode(list, {
    expression: (code) => `expression(function () {\n  return (${code})\n})`,
  })
}

/**
 * The data sources of a root, the global data handler applied to the items
 * without their own; warns about relative URIs.
 */
export function pageDataSource(
  root: RootSchema,
  warn: (message: string) => void,
) {
  const dataSource = withGlobalDataHandler(
    (root.dataSource?.list ?? []) as object[],
    root.dataSource?.dataHandler,
  )
  for (const item of dataSource as {
    id?: string
    options?: { uri?: unknown }
  }[]) {
    const uri = item.options?.uri
    // Relative to the designer before, to the generated app now
    if (typeof uri === 'string' && !/^([a-z][\w+.-]*:)?\/\//i.test(uri)) {
      warn(
        `Data source "${item.id}" requests "${uri}" relative to the generated app`,
      )
    }
  }
  return dataSource
}

/** Imports of the components (grouped by library) and their sub-component constants. */
export function componentImports(components: Map<string, ResolvedComponent>) {
  const imports: string[] = []
  const statements: string[] = []
  const byLibrary = new Map<string, string[]>()
  for (const { importFrom, sub, tag } of components.values()) {
    if (!importFrom) continue
    if (importFrom.imported === 'default') {
      imports.push(`import ${importFrom.local} from '${importFrom.source}'`)
    } else {
      const specifier =
        importFrom.imported === importFrom.local
          ? importFrom.local
          : `${importFrom.imported} as ${importFrom.local}`
      const list = byLibrary.get(importFrom.source) ?? []
      if (!list.includes(specifier)) list.push(specifier)
      byLibrary.set(importFrom.source, list)
    }
    if (sub) statements.push(`const ${tag} = ${sub}`)
  }
  imports.unshift(
    ...[...byLibrary].map(
      ([lib, names]) => `import { ${names.join(', ')} } from '${lib}'`,
    ),
  )
  return { imports, statements }
}

/** The `setup` function of component options. */
function setupOf(options: AstNode | null): AstNode | null {
  const setup = options && findProperty(options, 'setup')
  if (!setup) return null
  const fn = setup.value
  return fn.type === 'FunctionExpression' ||
    fn.type === 'ArrowFunctionExpression'
    ? fn
    : null
}

/** The source panel's code of the root, or the code written from its schema. */
function sourceOf(root: RootSchema, warn: (message: string) => void) {
  const origin = root.meta?.originCode
  if (typeof origin === 'string' && origin.trim()) {
    try {
      const program = parseModule(origin)
      const options = findOptions(program)
      const setup = setupOf(options)
      if (options && setup?.body.type === 'BlockStatement') {
        return { code: origin, program, options, setup }
      }
    } catch {}
    warn(
      'The source code is not a Composition API component (`defineComponent({ setup() {} })`); written from the schema',
    )
  }
  const code = vueInitialCode(root)
  const program = parseModule(code)
  const options = findOptions(program) as AstNode
  return { code, program, options, setup: setupOf(options) as AstNode }
}

/** Names of the page the template reads from `setup()`. */
const PAGE_NAMES = ['state', 'setState', 'props', ...CONTEXT_KEYS]

/** A name not used in `code`, from `name`. */
export function freeName(code: string, name: string) {
  let free = name
  while (new RegExp(`\\b${free.replace(/\$/g, '\\$')}\\b`).test(code))
    free = `_${free}`
  return free
}

/**
 * The script of a page or component: the source panel's `setup()` code (or
 * the code written from the schema) with the components registered and
 * `usePage` from `src/lowcode`. The page is created at the start of
 * `setup()` with its data sources and props, the refs and reactive objects
 * are bound to its state before the `return`, and the page names the
 * template reads (`state`, `utils`, ...) are returned.
 */
export function pageScript(input: ScriptInput): ScriptResult {
  const { root, components, warn } = input
  const { code, program, options, setup } = sourceOf(root, warn)
  const s = new MagicString(code)

  // The local names of `ref`, `reactive` and `usePage`
  const factories = new Set<string>()
  let usePageName: string | undefined
  for (const node of program.body as AstNode[]) {
    if (node.type !== 'ImportDeclaration') continue
    const from = node.source.value
    if (from !== 'vue' && from !== 'lowcode') continue
    for (const spec of node.specifiers as AstNode[]) {
      const imported = spec.imported?.name ?? spec.imported?.value
      if (from === 'lowcode') {
        if (imported === 'usePage') usePageName = spec.local.name
      } else if (imported === 'ref' || imported === 'reactive') {
        factories.add(spec.local.name)
      }
    }
    // Replaced by the import of src/lowcode below
    if (from === 'lowcode') s.remove(node.start, node.end)
  }

  const page = freeName(code, 'page')
  const body = setup.body.body as AstNode[]
  const pageCalls: AstNode[] = []
  if (usePageName) {
    walk(setup.body, (node) => {
      if (
        node.type === 'CallExpression' &&
        node.callee.type === 'Identifier' &&
        node.callee.name === usePageName
      ) {
        pageCalls.push(node)
      }
    })
  }
  const bindings = body
    .filter((stmt) => stmt.type === 'VariableDeclaration')
    .flatMap((stmt) => stmt.declarations as AstNode[])
    .filter(
      ({ id, init }) =>
        id.type === 'Identifier' &&
        init?.type === 'CallExpression' &&
        init.callee.type === 'Identifier' &&
        factories.has(init.callee.name),
    )
    .map(({ id }) => id.name as string)
  const returned = body.find((stmt) => stmt.type === 'ReturnStatement')
  const returnedObject =
    returned?.argument?.type === 'ObjectExpression' ? returned.argument : null
  const returnedNames = new Set(
    ((returnedObject?.properties ?? []) as AstNode[])
      .filter((p) => p.type === 'Property' && !p.computed)
      .map((p) => propName(p.key)),
  )
  const templateNames = PAGE_NAMES.filter(
    (name) =>
      !returnedNames.has(name) &&
      new RegExp(`\\b${name}\\b`).test(input.template),
  )
  if (templateNames.length && !returnedObject) {
    warn(
      `setup() of ${root.fileName} returns no object literal: the template cannot read ${templateNames.join(', ')}`,
    )
  }

  const dataSource = pageDataSource(root, warn)
  const usesContext =
    dataSource.length > 0 ||
    pageCalls.length > 0 ||
    templateNames.some((name) => name !== 'props')

  // The props of setup(): the template and the page read them
  const [param] = setup.params as AstNode[]
  let propsName = param?.type === 'Identifier' ? param.name : undefined
  if (!param && (usesContext || templateNames.includes('props'))) {
    s.appendLeft(code.indexOf('(', setup.start) + 1, 'props')
    propsName = 'props'
  }

  const { imports, statements } = componentImports(components)

  if (components.size) {
    const existing = findProperty(options, 'components')
    const names = [...components.keys()].join(', ')
    if (existing && existing.value.type === 'ObjectExpression') {
      const props = existing.value.properties as AstNode[]
      if (props.length) s.appendLeft(props[props.length - 1].end, `, ${names}`)
      else s.overwrite(existing.value.start, existing.value.end, `{ ${names} }`)
    } else {
      s.appendRight(options.start + 1, `\n  components: { ${names} },`)
    }
  }

  if (usesContext) {
    for (const call of pageCalls) s.overwrite(call.start, call.end, page)
    const config = [
      ...(bindings.length
        ? [`state: [${bindings.map((name) => `'${name}'`).join(', ')}]`]
        : []),
      ...(dataSource.length
        ? [`dataSource: ${dataSourceCode(dataSource)}`]
        : []),
    ]
    s.appendLeft(
      setup.body.start + 1,
      `\n    const ${page} = usePage(${config.length ? `{ ${config.join(', ')} }` : '{}'}, ${propsName ?? '{}'});`,
    )
    if (bindings.length) {
      s.appendLeft(
        returned ? returned.start : setup.body.end - 1,
        `${page}.bind({ ${bindings.join(', ')} });\n    `,
      )
    }
    const helpers = [
      ...(config.some((c) => c.includes('expression(')) ? ['expression'] : []),
      'usePage',
    ]
    imports.push(
      `import { ${helpers.join(', ')} } from '${input.contextImport}'`,
    )
  }
  if (returnedObject && templateNames.length) {
    const added = templateNames.map((name) =>
      name === 'props'
        ? propsName === 'props'
          ? 'props'
          : `props: ${propsName ?? '{}'}`
        : `${name}: ${page}.${name}`,
    )
    const properties = returnedObject.properties as AstNode[]
    const last = properties[properties.length - 1]
    if (last) s.appendLeft(last.end, `, ${added.join(', ')}`)
    else
      s.overwrite(
        returnedObject.start,
        returnedObject.end,
        `{ ${added.join(', ')} }`,
      )
  }

  const lastImport = (program.body as AstNode[])
    .filter((n) => n.type === 'ImportDeclaration')
    .pop()
  const header = [
    ...imports,
    ...(statements.length ? ['', ...statements] : []),
  ].join('\n')
  if (header) {
    if (lastImport) s.appendRight(lastImport.end, `\n${header}`)
    else s.prepend(`${header}\n\n`)
  }
  return { script: s.toString(), usesContext }
}
