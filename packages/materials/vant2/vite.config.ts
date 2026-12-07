import { lowcodeMaterial } from '@cdlab996/lowcode-material-builder'
import type { Plugin } from 'vite'
import { defineConfig } from 'vite'

/**
 * vant's `@font-face` bundles the icon font as a woff2 data URL and falls
 * back to a woff on at.alicdn.com; drop that fallback so the material
 * requests no third-party host.
 */
function vantIconFont(): Plugin {
  return {
    name: 'vant-icon-font',
    transform(code, id) {
      if (!/[/\\]vant[/\\]lib[/\\]index\.css$/.test(id)) return
      return code.replace(
        /,\s*url\(\s*['"]?(?:https?:)?\/\/[^)]*\)\s*format\(\s*['"]?woff['"]?\s*\)/g,
        '',
      )
    },
  }
}

export default defineConfig({
  plugins: [
    vantIconFont(),
    lowcodeMaterial({
      sourceMap: false,
      assetsConfig: {
        builtinAssets: {
          packages: [],
          components: [],
        },
      },
    }),
  ],
})
