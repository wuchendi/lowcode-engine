import type { Plugin } from 'vite'

/** Libraries every page of the engine provides as globals. */
export const PAGE_GLOBALS: Record<string, string> = {
  react: 'React',
  'react-dom': 'ReactDOM',
  // The engine's `window.ReactDOM` (React 19) carries createRoot
  'react-dom/client': 'ReactDOM',
  lodash: '_',
}

const PREFIX = '\0page-global:'
const LODASH = /^lodash(?:-es)?(?:\/([a-zA-Z]\w*)(?:\.js)?)?$/

/**
 * Resolves each mapped module id to `module.exports = <global path>`, so
 * that default, named and CommonJS imports (including the `require()` calls
 * inside CommonJS dependencies) all read the page globals; rolldown
 * externals would leave `require()` in the bundle. Dotted globals are
 * property paths. When `lodash` is mapped, lodash-es and the per-method
 * modules of both read the same global. With `prebundle`, the dev server's
 * pre-bundled dependencies read them too.
 */
export function globals(
  map: Record<string, string>,
  { prebundle = false }: { prebundle?: boolean } = {},
): Plugin {
  const has = (id: string) => Object.prototype.hasOwnProperty.call(map, id)
  const plugin = {
    name: 'page-globals',
    resolveId(id: string) {
      if (has(id)) return PREFIX + id
      const lodash = has('lodash') ? id.match(LODASH) : null
      return lodash
        ? `${PREFIX}lodash${lodash[1] ? `.${lodash[1]}` : ''}`
        : null
    },
    load(id: string) {
      if (!id.startsWith(PREFIX)) return null
      const key = id.slice(PREFIX.length)
      const method = has(key) ? '' : key.slice('lodash'.length)
      const path = `${map[has(key) ? key : 'lodash']}${method}`
        .split('.')
        .map((part) => `[${JSON.stringify(part)}]`)
        .join('')
      return `module.exports = (typeof globalThis !== 'undefined' ? globalThis : self)${path}`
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
