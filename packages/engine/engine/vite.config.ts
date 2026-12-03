import type { Plugin } from 'vite'
import { defineConfig } from 'vite'
import pkg from './package.json' with { type: 'json' }

/** Libraries the designer page provides as globals. */
const GLOBALS: Record<string, string> = {
  react: 'React',
  'react-dom': 'ReactDOM',
  'prop-types': 'PropTypes',
  '@alifd/next': 'Next',
  moment: 'moment',
  lodash: '_',
}

const GLOBAL_PREFIX = '\0engine-global:'

/**
 * Resolves the page globals to `module.exports = window.X`, so that ESM
 * imports and the `require()` calls of bundled CommonJS dependencies both
 * read them (rolldown externals would leave `require()` in the bundle).
 */
function globals(map: Record<string, string>): Plugin {
  return {
    name: 'engine:globals',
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

// The browser bundle: the whole engine as `window.AliLowCodeEngine`, with its
// styles in one stylesheet. Runs after tsdown, which owns `dist/index.*`.
export default defineConfig({
  plugins: [globals(GLOBALS)],
  // Bundle the engine packages from their sources (with their styles)
  resolve: { conditions: ['source', 'module', 'browser', 'default'] },
  define: {
    VERSION_PLACEHOLDER: JSON.stringify(pkg.version),
    'process.env.NODE_ENV': JSON.stringify('production'),
  },
  build: {
    emptyOutDir: false,
    sourcemap: true,
    target: 'es2018',
    cssCodeSplit: false,
    lib: {
      entry: './src/index.ts',
      name: 'AliLowCodeEngine',
      formats: ['umd'],
      fileName: () => 'js/engine-core.js',
      cssFileName: 'css/engine-core',
    },
    rolldownOptions: {
      output: { exports: 'named' },
    },
  },
})
