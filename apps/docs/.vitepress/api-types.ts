import { fileURLToPath } from 'node:url'
import ts from 'typescript'

const packages = fileURLToPath(new URL('../../../packages/', import.meta.url))
const engine = `${packages}engine/`

/** The name of the headings about what the package itself exports */
export const PACKAGE = '@cdlab996/lowcode-engine'

export interface Member {
  /** With its parameters if it is a function: `select(id)` */
  label: string
  /** As in the sources, for what reads better than the description alone */
  type: string
}

/** What a type or the package has, by name. */
export type Members = Map<string, Member>

const FORMAT =
  ts.TypeFormatFlags.NoTruncation |
  ts.TypeFormatFlags.UseAliasDefinedOutsideCurrentScope

/** The undefined of an optional member says nothing more than its `?`. */
const withoutUndefined = (type: string) =>
  type.replace(/^\((.*)\) \| undefined$/, '$1').replace(/ \| undefined$/, '')

/** The defaults of the type parameters of the models */
const DEFAULTS =
  /\b(ActiveTracker|ComponentMeta|Detecting|DocumentModel|Dragon|ExclusiveGroup|LocationData|ModalNodesManager|NodeChildren|NodeSelection|Prop|ProjectSchema|ReactElement|Sensor|Setter|SettingTopEntry)<[^<>]*>/g

/** Names the models only, as the sources do. */
function withoutDefaults(type: string): string {
  const shorter = type.replace(DEFAULTS, '$1')
  return shorter === type ? type : withoutDefaults(shorter)
}

function describe(
  checker: ts.TypeChecker,
  symbol: ts.Symbol,
  node: ts.Node,
): Member {
  const { name } = symbol
  const optional = symbol.flags & ts.SymbolFlags.Optional
  const type = checker.getTypeOfSymbolAtLocation(symbol, node)
  const [signature] = checker.getNonNullableType(type).getCallSignatures()
  if (!signature) {
    const text = checker.typeToString(type, node, FORMAT)
    return {
      label: name,
      type: withoutDefaults(optional ? withoutUndefined(text) : text),
    }
  }
  const parameters = signature.parameters.map((parameter) => {
    const declaration = parameter.valueDeclaration as ts.ParameterDeclaration
    const isRest = Boolean(declaration.dotDotDotToken)
    const isOptional = checker.isOptionalParameter(declaration)
    const text = checker.typeToString(
      checker.getTypeOfSymbolAtLocation(parameter, node),
      node,
      FORMAT,
    )
    const label = ts.isIdentifier(declaration.name) ? parameter.name : 'props'
    return {
      label: `${isRest ? '...' : ''}${label}${isOptional ? '?' : ''}`,
      type: isOptional ? withoutUndefined(text) : text,
    }
  })
  const result = checker.typeToString(signature.getReturnType(), node, FORMAT)
  return {
    label: `${name}(${parameters.map(({ label }) => label).join(', ')})`,
    type: withoutDefaults(
      `(${parameters
        .map(({ label, type }) => `${label}: ${type}`)
        .join(', ')}) => ${result}`,
    ),
  }
}

/** Reads the public types of the engine and the schema from their sources. */
export function readApi() {
  const config = `${engine}engine/tsconfig.json`
  const { options } = ts.getParsedCommandLineOfConfigFile(
    config,
    {},
    {
      ...ts.sys,
      onUnRecoverableConfigFileDiagnostic({ messageText }) {
        throw new Error(ts.flattenDiagnosticMessageText(messageText, '\n'))
      },
    },
  )!
  const files = {
    // First: the engine has types of its own for the values in them
    dataSource: `${packages}protocol/src/data-source/types.ts`,
    api: `${engine}types/src/shell/api/index.ts`,
    model: `${engine}types/src/shell/model/index.ts`,
    type: `${engine}types/src/shell/type/index.ts`,
    package: `${engine}engine/src/index.ts`,
  }
  const program = ts.createProgram(Object.values(files), options)
  const checker = program.getTypeChecker()

  const exportsOf = (file: string) => {
    const source = program.getSourceFile(file)!
    return checker
      .getExportsOfModule(checker.getSymbolAtLocation(source)!)
      .map((symbol) => ({
        source,
        symbol:
          symbol.flags & ts.SymbolFlags.Alias
            ? checker.getAliasedSymbol(symbol)
            : symbol,
        name: symbol.name,
      }))
  }

  const types = new Map<string, Members>()
  const values: Members = new Map()
  const names: Record<'api' | 'model', string[]> = { api: [], model: [] }

  for (const [kind, file] of Object.entries(files)) {
    for (const { source, symbol, name } of exportsOf(file)) {
      if (kind === 'package' && symbol.flags & ts.SymbolFlags.Value) {
        values.set(name, describe(checker, symbol, source))
      }
      const isObject = ts.SymbolFlags.Interface | ts.SymbolFlags.Class
      if (!(symbol.flags & isObject)) continue
      // `EngineOptions` is also what its `config` is
      const key = kind === 'package' && types.has(name) ? 'createEngine' : name
      const type = checker.getDeclaredTypeOfSymbol(symbol)
      const members: Members = new Map()
      for (const member of checker.getPropertiesOfType(type)) {
        members.set(member.name, describe(checker, member, source))
      }
      types.set(key, members)
      if (kind === 'api' || kind === 'model') names[kind].push(name)
    }
  }
  types.set(PACKAGE, values)
  return { types, names }
}
