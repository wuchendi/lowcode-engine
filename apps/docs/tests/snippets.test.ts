import { readdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import type { FrameworkName } from '../../../packages/plugins/code-editor/src/frameworks'
import { getFramework } from '../../../packages/plugins/code-editor/src/frameworks'
import { getValue, setValue } from '../snippets/materials/tabs'

const dir = fileURLToPath(new URL('../snippets/page-code/', import.meta.url))
const samples = readdirSync(dir)
const samplesOf = (framework: string) =>
  samples.filter((name) => name.startsWith(framework))

/** The page code samples are read as the source panel reads them on save. */
describe.each<[FrameworkName, string[]]>([
  ['vue3', samplesOf('vue')],
  ['vue2', samplesOf('vue')],
  ['react', samplesOf('react')],
])('page code samples: %s', (name, files) => {
  it.each(files)('%s', (file) => {
    const framework = getFramework(name)
    const code = readFileSync(dir + file, 'utf8')
    expect(() =>
      framework.transform('page', code, framework.globals),
    ).not.toThrow()
  })
})

it('has samples of every framework', () => {
  expect(samplesOf('vue').length + samplesOf('react').length).toBe(
    samples.length,
  )
})

/** The parts of a node that the sample uses. */
function tabs(titles: string[]) {
  let id = 0
  const create = (props: Record<string, unknown>) => {
    const child = {
      id: `node${id++}`,
      getPropValue: (key: string) => props[key],
      setPropValue: (key: string, value: unknown) => {
        props[key] = value
      },
      remove: () => {
        list.splice(list.indexOf(child), 1)
      },
    }
    return child
  }
  const list: ReturnType<typeof create>[] = []
  const node = {
    children: {
      map: (fn: (child: unknown) => unknown) => list.map(fn),
      insert(child: ReturnType<typeof create>, index: number) {
        const old = list.indexOf(child)
        if (old >= 0) list.splice(old, 1)
        list.splice(index, 0, child)
      },
    },
    document: {
      createNode: ({ props }: { props: Record<string, unknown> }) =>
        create(props),
    },
  }
  for (const title of titles) list.push(create({ title }))
  return { target: { node } as never, list }
}

it('edits the children of a tabs node as a list', () => {
  const { target, list } = tabs(['a', 'b', 'c'])
  const [a, , c] = list
  const value = getValue(target)

  setValue(target, [value[2], { title: 'new' }, { ...value[0], title: 'A' }])

  expect(getValue(target).map((item) => item.title)).toEqual(['c', 'new', 'A'])
  expect(list[0]).toBe(c)
  expect(list[2]).toBe(a)
})
