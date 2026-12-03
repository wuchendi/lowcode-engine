import type { Plugin } from 'vite'
import { defineConfig } from 'vite'

/** Libraries the page provides as globals. */
const GLOBALS: Record<string, string> = {
  react: 'React',
  'react-dom': 'ReactDOM',
  'prop-types': 'PropTypes',
  '@alifd/next': 'Next',
  '@alifd/next/lib/config-provider': 'Next.ConfigProvider',
  moment: 'moment',
  lodash: '_',
}

const GLOBAL_PREFIX = '\0react-simulator-renderer-global:'

/**
 * Resolves the page globals to `module.exports = window.X`, so that ESM
 * imports and the `require()` calls of bundled CommonJS dependencies both
 * read them (rolldown externals would leave `require()` in the bundle).
 */
function globals(map: Record<string, string>): Plugin {
  return {
    name: 'react-simulator-renderer:globals',
    enforce: 'pre',
    resolveId(id) {
      if (Object.hasOwn(map, id)) return GLOBAL_PREFIX + id
      // lodash and its per-method modules read `_`
      const lodash = id.match(/^lodash\/([a-zA-Z]\w*)(?:\.js)?$/)
      return lodash ? `${GLOBAL_PREFIX}_.${lodash[1]}` : null
    },
    load(id) {
      if (!id.startsWith(GLOBAL_PREFIX)) return null
      const key = id.slice(GLOBAL_PREFIX.length)
      const path = (map[key] ?? key)
        .split('.')
        .map((part) => `[${JSON.stringify(part)}]`)
        .join('')
      return `module.exports = window${path}`
    },
  }
}

// The browser bundle, as `window.___ReactSimulatorRenderer___`. Runs after tsdown, which owns
// `dist/index.*`.
export default defineConfig({
  plugins: [globals(GLOBALS)],
  // Bundle the workspace packages from their sources (with their styles)
  resolve: { conditions: ['source', 'module', 'browser', 'default'] },
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  build: {
    emptyOutDir: false,
    sourcemap: true,
    target: 'es2018',
    cssCodeSplit: false,
    lib: {
      entry: './src/index.ts',
      name: '___ReactSimulatorRenderer___',
      formats: ['umd'],
      fileName: () => 'js/react-simulator-renderer.js',
      cssFileName: 'css/react-simulator-renderer',
    },
    rolldownOptions: { output: { exports: 'named' } },
  },
})
