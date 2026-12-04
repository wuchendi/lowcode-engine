import type { Plugin } from 'vite'

/** Libraries every page of the engine provides as globals. */
export const PAGE_GLOBALS: Record<string, string> = {
  react: 'React',
  'react-dom': 'ReactDOM',
  // React 18's UMD build carries createRoot
  'react-dom/client': 'ReactDOM',
  'prop-types': 'PropTypes',
  lodash: '_',
}

/**
 * Resolves the page globals to `module.exports = window.X`, so that default,
 * named and CommonJS imports of bundled dependencies all read the globals
 * (rolldown externals would leave `require()` in the bundle). lodash,
 * lodash-es and their per-method modules read `_`. With `prebundle`, the
 * dev server's pre-bundled dependencies read them too.
 */
export function globals(
  map: Record<string, string>,
  { prebundle = false }: { prebundle?: boolean } = {},
): Plugin {
  const prefix = '\0page-global:'
  const plugin = {
    name: 'page-globals',
    resolveId(id: string) {
      if (Object.prototype.hasOwnProperty.call(map, id)) return prefix + id
      const lodash = id.match(/^lodash(?:-es)?(?:\/([a-zA-Z]\w*)(?:\.js)?)?$/)
      return lodash ? `${prefix}_${lodash[1] ? `.${lodash[1]}` : ''}` : null
    },
    load(id: string) {
      if (!id.startsWith(prefix)) return null
      const key = id.slice(prefix.length)
      const path = (map[key] ?? key)
        .split('.')
        .map((part) => `[${JSON.stringify(part)}]`)
        .join('')
      return `module.exports = window${path}`
    },
  }
  return {
    ...plugin,
    enforce: 'pre',
    config: prebundle
      ? () => ({
          optimizeDeps: {
            exclude: Object.keys(map),
            rolldownOptions: { plugins: [plugin] },
          },
        })
      : undefined,
  }
}
