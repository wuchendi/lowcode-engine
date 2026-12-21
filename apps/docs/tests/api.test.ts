import { readdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { HEADER, MARKER } from '../.vitepress/api-tables'
import { PACKAGE, readApi } from '../.vitepress/api-types'

/** The members each type has in the tables of the pages of a directory. */
function readPages(name: string) {
  const dir = fileURLToPath(new URL(`../${name}/`, import.meta.url))
  const pages = new Map<string, string[]>()
  for (const file of readdirSync(dir)) {
    let owner: string | undefined
    let listed = false
    for (const line of readFileSync(dir + file, 'utf8').split('\n')) {
      const marker = MARKER.exec(line)
      if (marker) {
        owner = marker[1]
        pages.set(owner, pages.get(owner) ?? [])
      }
      if (!line.startsWith('|')) {
        listed = false
        continue
      }
      const cell = line.split('|')[1].trim()
      if (cell === HEADER) listed = true
      const name = /^`(.+)`$/.exec(cell)?.[1]
      if (listed && owner && name) pages.get(owner)!.push(name)
    }
  }
  return pages
}

/** What the APIs take or give and is described with them */
const RELATED = [
  PACKAGE,
  'createEngine',
  'Engine',
  'EngineOptions',
  'EngineEvents',
  'Command',
  'CommandParameter',
  'ComponentAction',
  'ActionContentObject',
  'ContextMenuAction',
  'Plugin',
  'PluginDefinition',
  'Setter',
  'SetterProps',
  'SettingsPopup',
]

/** What a schema is made of */
const PROTOCOL = [
  'ProjectSchema',
  'NpmInfo',
  'ContainerSchema',
  'NodeSchema',
  'JSExpression',
  'JSFunction',
  'JSSlot',
  'InterpretDataSource',
  'InterpretDataSourceConfig',
]

const { types, names } = readApi()
const pages = readPages('api')
const protocol = readPages('protocol')

describe('API pages', () => {
  it('describe every API and model', () => {
    const described = [...names.api, ...names.model].filter(
      // The generic bases of the models, and an option of no API
      (name) => !name.startsWith('IBase') && name !== 'ILoggerOptions',
    )
    expect([...pages.keys()].sort()).toEqual([...described, ...RELATED].sort())
  })

  it.each([...pages])('list each member of %s once', (name, listed) => {
    expect([...listed].sort()).toEqual([...types.get(name)!.keys()].sort())
  })
})

describe('protocol pages', () => {
  it('describe every part of a schema', () => {
    expect([...protocol.keys()].sort()).toEqual([...PROTOCOL].sort())
  })

  it.each([...protocol])('list each field of %s once', (name, listed) => {
    // A root is a node too: its page lists what it has besides
    const inherited =
      name === 'ContainerSchema' ? types.get('NodeSchema') : null
    const fields = [...types.get(name)!.keys()].filter(
      (field) => !field.startsWith('__') && !inherited?.has(field),
    )
    expect([...listed].sort()).toEqual(fields.sort())
  })
})
