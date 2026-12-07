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
})
