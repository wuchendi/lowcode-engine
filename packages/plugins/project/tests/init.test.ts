import { describe, expect, it, vi } from 'vitest'
import { createInitPlugin } from '../src/plugins/init'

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
async function init(ready: boolean) {
  let fireReady = () => {}
  const opened: unknown[] = []
  const project = {
    setI18n() {},
    openDocument(doc: { fileName: string } | string) {
      opened.push(doc)
      return { id: typeof doc === 'string' ? doc : `doc:${doc.fileName}` }
    },
    // Like the engine's: at once when ready, then on every ready
    onSimulatorRendererReady(fn: () => void) {
      fireReady = fn
      if (ready) fn()
      return () => {}
    },
  }
  const plugin = createInitPlugin(
    { assets: {}, sample: { roots: ROOTS } } as never,
    { load: async () => null } as never,
  )
  await plugin({
    project,
    material: { setAssets: async () => {} },
  } as never).init()
  return { opened, fireReady: () => fireReady() }
}

describe('ProjectInit', () => {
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
