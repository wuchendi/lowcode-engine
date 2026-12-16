import { describe, expect, it, vi } from 'vitest'
import { createInitPlugin } from '../src/plugins/init'

vi.mock('@cdlab996/lowcode-engine', () => ({
  definePlugin: (plugin: object) => plugin,
}))
vi.mock('@cdlab996/lowcode-plugin-inject', () => ({
  injectAssets: async (assets: unknown) => assets,
}))
vi.mock('../src/plugins/materials', () => ({
  restoreMaterials: async () => {},
}))

const ROOTS = [
  { componentName: 'Component', fileName: 'UserCard' },
  { componentName: 'Page', fileName: '/' },
  { componentName: 'Page', fileName: '/about' },
]

/** Runs the plugin over a project whose renderer is `ready` or not yet. */
async function init(ready: boolean, saved: unknown = null) {
  let fireReady = () => {}
  const opened: unknown[] = []
  const fields: Record<string, unknown> = {}
  const project = {
    setI18n(value: unknown) {
      fields.i18n = value
    },
    set(key: string, value: unknown) {
      fields[key] = value
    },
    openDocument(doc: { fileName: string } | string) {
      opened.push(doc)
      return { id: typeof doc === 'string' ? doc : `doc:${doc.fileName}` }
    },
  }
  const canvas = {
    // Like the engine's: at once when ready, then on every ready
    onReady(fn: () => void) {
      fireReady = fn
      if (ready) fn()
      return () => {}
    },
  }
  const plugin = createInitPlugin(
    { assets: {}, sample: { roots: ROOTS } } as never,
    { load: async () => saved } as never,
    { urls: [] },
  )
  await plugin.setup(
    { project, canvas, material: { setAssets: async () => {} } } as never,
    undefined,
  )
  return { opened, fields, fireReady: () => fireReady() }
}

describe('ProjectInit', () => {
  it('restores every field of the saved project', async () => {
    const schema = {
      version: '1.0.0',
      componentsMap: [{ componentName: 'Old' }],
      componentsTree: ROOTS,
      i18n: { 'zh-CN': { hello: '你好' } },
      utils: [{ name: 'format', type: 'function', content: {} }],
      constants: { API: '/api' },
      css: 'body { margin: 0 }',
      dataSource: { list: [] },
      config: { theme: 'dark' },
      meta: { name: 'demo' },
    }
    const { fields, opened } = await init(true, { schema })
    const { componentsMap, componentsTree, ...rest } = schema
    expect(fields).toEqual(rest)
    expect(opened).toEqual([...ROOTS, 'doc:/'])
  })

  it.each([
    ['before', true],
    ['after', false],
  ])('opens the pages once, the renderer ready %s it', async (_, ready) => {
    const { opened, fireReady } = await init(ready)
    if (!ready) {
      expect(opened).toEqual([])
      fireReady()
    }
    expect(opened).toEqual([...ROOTS, 'doc:/'])

    // The canvas reloads
    fireReady()
    fireReady()
    expect(opened).toEqual([...ROOTS, 'doc:/'])
  })
})
