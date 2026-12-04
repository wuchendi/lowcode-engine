import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import type { Plugin } from 'vite'
import { describe, expect, it } from 'vitest'
import config from '../vite.config'

const css = readFileSync(
  createRequire(import.meta.url).resolve('vant/lib/index.css'),
  'utf8',
)

describe('vant4 icon font', () => {
  it('is bundled, with no third-party url', async () => {
    const plugin = (config.plugins ?? [])
      .flat()
      .find((p) => (p as Plugin)?.name === 'vant-icon-font') as Plugin
    expect(plugin, 'vant-icon-font plugin').toBeDefined()
    const transform = plugin.transform as (code: string, id: string) => string
    const out = transform(css, '/x/node_modules/vant/lib/index.css')
    const fontFace = out.match(
      /@font-face\{[^}]*font-family:\s*vant-icon[^}]*\}/,
    )?.[0]
    expect(fontFace).toContain('url(')
    expect(fontFace).toMatch(/url\(['"]?data:font\/woff2;/)
    expect(out).not.toMatch(/url\(\s*['"]?(?:https?:)?\/\//)
  })
})
