// Renames the types of `@cdlab996/lowcode-types` from their 3.x names
// (`IPublicModelPluginContext`) to those of 4.0 (`PluginContext`):
//
//   node rename-types-4.0.mjs <directory or file> ...
//
// Where a file uses the new name for something else, the type is imported as
// `Public<name>`. Files without an old name stay as they are, so it can run
// again.
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { extname, join } from 'node:path'

/** The names that are not just the old one without its prefix. */
const NAMES = {
  // Types of the DOM and of JavaScript
  IPublicModelNode: 'DocumentNode',
  IPublicModelSelection: 'NodeSelection',
  IPublicModelHistory: 'UndoHistory',
  IPublicModelClipboard: 'NodeClipboard',
  IPublicTypeDisposable: 'Dispose',
  // Two with the same name
  IPublicApiCommand: 'Commands',
  IPublicModelDragObject: 'DraggedObject',
}
const OLD = /\bIPublic(?:Api|Enum|Model|Type)([A-Z]\w*)/g
const EXTENSIONS = new Set(
  '.ts .tsx .mts .cts .js .jsx .mjs .cjs .vue .md'.split(' '),
)
const SKIPPED = new Set(['node_modules', 'dist', 'es', 'lib', '.git'])

const nameOf = (old, rest) => NAMES[old] ?? rest

/** The code without what cannot be a use of a name. */
const withoutText = (code) =>
  code
    .replace(/\/\*[\s\S]*?\*\/|(?<!:)\/\/.*/g, '')
    .replace(/'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"/g, "''")

/** Whether `code` has `name` as a name of its own: no key, no member. */
const uses = (code, name) =>
  new RegExp(`(?<![.\\w$])${name}(?![\\w$]|\\??:(?!:))`).test(code) ||
  new RegExp(`\\b(?:const|let|var|class|function)\\s+${name}\\b`).test(code)

export function rename(source, isCode = true) {
  if (!isCode) return source.replace(OLD, nameOf)
  const code = withoutText(source)
  /** The names this file gets the type by, where the new one is taken */
  const aliases = new Map()
  for (const [old, rest] of source.matchAll(OLD)) {
    const name = nameOf(old, rest)
    if (uses(code, name)) aliases.set(old, `Public${name}`)
  }
  return source
    .replace(
      // The braces of an import or export
      /\b(import|export)(\s+(?:type\s+)?)\{([^}]*)\}/g,
      (_, keyword, type, names) => {
        const renamed = names.replace(
          new RegExp(`${OLD.source}(\\s+as\\s+)?`, 'g'),
          (old, rest, as) => {
            const name = nameOf(old.replace(/\s+as\s+$/, ''), rest)
            const alias = aliases.get(old.trim())
            if (as) return name + as
            return alias ? `${name} as ${alias}` : name
          },
        )
        return `${keyword}${type}{${renamed}}`
      },
    )
    .replace(OLD, (old, rest) => aliases.get(old) ?? nameOf(old, rest))
}

function* filesOf(path) {
  if (!statSync(path).isDirectory()) {
    if (EXTENSIONS.has(extname(path))) yield path
    return
  }
  for (const entry of readdirSync(path)) {
    if (!SKIPPED.has(entry)) yield* filesOf(join(path, entry))
  }
}

let changed = 0
for (const root of process.argv.slice(2)) {
  for (const file of filesOf(root)) {
    const source = readFileSync(file, 'utf8')
    const result = rename(source, extname(file) !== '.md')
    if (result === source) continue
    writeFileSync(file, result)
    changed++
  }
}
console.log(`${changed} files changed`)
