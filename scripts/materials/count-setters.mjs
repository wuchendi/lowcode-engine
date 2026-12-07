// node scripts/materials/count-setters.mjs
// Counts, per material, the metas and the props offering each of the setters
// below (alone or among several), from the evaluated metas.
import { globSync } from 'node:fs'
import { createRequire } from 'node:module'
import { basename, join } from 'node:path'
import { pathToFileURL } from 'node:url'

const { MATERIALS } = createRequire(import.meta.url)('./paths.cjs')
const SETTERS = ['JsonSetter', 'CIconSetter', 'ArraySetter', 'ColorSetter']

const namesOf = (setter) =>
  [setter]
    .flat()
    .flatMap((s) =>
      typeof s === 'string'
        ? [s]
        : [s?.componentName, ...namesOf(s?.props?.setters ?? [])],
    )
const propsOf = (props = []) =>
  props.flatMap((p) => (p.type === 'group' ? propsOf(p.items) : [p]))

const KEYS = ['metas', 'props', ...SETTERS]
const zero = () => Object.fromEntries(KEYS.map((key) => [key, 0]))
const total = zero()
const table = {}
for (const dir of Object.values(MATERIALS)) {
  const files = globSync(join(dir, 'src/lowcode/*/meta.ts'))
  const row = { ...zero(), metas: files.length }
  for (const file of files) {
    const { default: meta } = await import(pathToFileURL(file).href)
    for (const prop of propsOf(meta.configure.props)) {
      row.props++
      const names = namesOf(prop.setter)
      for (const setter of SETTERS) if (names.includes(setter)) row[setter]++
    }
  }
  table[basename(dir)] = row
  for (const key of KEYS) total[key] += row[key]
}
console.table({ ...table, total })
