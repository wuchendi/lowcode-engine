import type { Plugin } from 'vite'
import { expect, test } from 'vitest'
import { globals, PAGE_GLOBALS } from '../src/globals'

type Hook = (id: string) => string | null

/** The code the plugin produces for `id`, or null when it does not handle it. */
function moduleOf(plugin: Plugin, id: string) {
  const resolved = (plugin.resolveId as Hook)(id)
  return resolved === null ? null : (plugin.load as Hook)(resolved)
}

const root = "(typeof globalThis !== 'undefined' ? globalThis : self)"

test('reads a mapped module from its global', () => {
  const plugin = globals(PAGE_GLOBALS)
  expect(moduleOf(plugin, 'react-dom/client')).toBe(
    `module.exports = ${root}["ReactDOM"]`,
  )
  expect(moduleOf(plugin, 'vue')).toBeNull()
})

test('reads a dotted global as a property path', () => {
  const plugin = globals({ ui: 'Lib.ui' })
  expect(moduleOf(plugin, 'ui')).toBe(`module.exports = ${root}["Lib"]["ui"]`)
})

test('reads lodash, lodash-es and their per-method modules from lodash', () => {
  const plugin = globals(PAGE_GLOBALS)
  for (const id of ['lodash', 'lodash-es']) {
    expect(moduleOf(plugin, id)).toBe(`module.exports = ${root}["_"]`)
  }
  for (const id of ['lodash/debounce', 'lodash-es/debounce.js']) {
    expect(moduleOf(plugin, id)).toBe(
      `module.exports = ${root}["_"]["debounce"]`,
    )
  }
})

test('leaves lodash bundled when it is not mapped', () => {
  const plugin = globals({ vue: 'Vue' })
  expect(moduleOf(plugin, 'lodash/debounce')).toBeNull()
})

test('pre-bundles with the globals only when asked', () => {
  expect(globals(PAGE_GLOBALS).config).toBeUndefined()
  const config = globals(PAGE_GLOBALS, { prebundle: true }).config as () => {
    optimizeDeps: { exclude: string[] }
  }
  expect(config().optimizeDeps.exclude).toContain('lodash')
})
