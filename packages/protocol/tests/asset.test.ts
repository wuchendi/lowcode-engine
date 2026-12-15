// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'
import {
  AssetLevel,
  AssetLoader,
  AssetType,
  assetItem,
  isAssetBundle,
  isAssetItem,
} from '../src'

afterEach(() => {
  document.head.innerHTML = ''
})

describe('asset guards', () => {
  it('tells items from bundles', () => {
    const item = assetItem(AssetType.CSSText, 'a{}', AssetLevel.Theme)
    expect(item).toEqual({
      type: 'cssText',
      content: 'a{}',
      level: AssetLevel.Theme,
      id: undefined,
    })
    expect(isAssetItem(item)).toBe(true)
    expect(isAssetBundle(item)).toBe(false)
    expect(isAssetBundle({ type: AssetType.Bundle, assets: [] })).toBe(true)
    expect(assetItem(AssetType.JSUrl, '')).toBeNull()
  })
})

describe('AssetLoader', () => {
  it('applies style texts in level order', async () => {
    await new AssetLoader().load([
      { type: AssetType.CSSText, content: '.app{}', level: AssetLevel.App },
      {
        type: AssetType.Bundle,
        level: AssetLevel.Library,
        assets: [{ type: AssetType.CSSText, content: '.lib{}' }],
      },
    ])
    const styles = [...document.head.querySelectorAll('style')].map(
      (style) => style.textContent,
    )
    expect(styles).toEqual(['.lib{}', '.app{}'])
  })

  it('loads module scripts as such', async () => {
    const script = { type: AssetType.JSUrl, content: 'app.js' }
    const loading = new AssetLoader().load({ ...script, scriptType: 'module' })
    await Promise.resolve()
    const element = document.head.querySelector('script')!
    expect(element.type).toBe('module')
    element.dispatchEvent(new Event('load'))
    await loading
  })

  it('puts the libraries behind promises in their places', async () => {
    const globals = window as unknown as Record<string, unknown>
    const made = (value: unknown) => Promise.resolve(() => value)
    Object.assign(globals, {
      Plain: Promise.resolve('plain'),
      Called: made('called'),
      Own: made('own'),
      Other: made('other'),
      Sync: 'sync',
    })
    const called = { async: true, exportMode: 'functionCall' } as const
    await new AssetLoader().loadAsyncLibrary({
      plain: { library: 'Plain', async: true },
      called: { library: 'Called', ...called },
      own: { library: 'Own', ...called, exportSourceLibrary: 'Own' },
      other: { library: 'Other', ...called, exportSourceLibrary: 'Source' },
      sync: { library: 'Sync' },
    })
    expect(globals.Plain).toBe('plain')
    expect(globals.Called).toBe('called')
    expect(globals.Own).toBe('own')
    expect(globals.Other).toBeTypeOf('function')
    expect(globals.Sync).toBe('sync')
  })
})
