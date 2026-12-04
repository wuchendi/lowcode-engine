import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import type { Plugin } from 'vite'
import { defineConfig } from 'vite'
import {
  commonRuntimeFiles,
  designerRuntime,
  packageFile,
  packages,
} from '../../scripts/vite/designer'

const here = dirname(fileURLToPath(import.meta.url))

/**
 * Files served at runtime: the common ones, Vue, the renderer/simulator
 * bundles of each runtime (Vue 2.7, Vue 3, React) and the workspace
 * materials.
 */
function runtimeFiles(dev: boolean): Record<string, string> {
  const files: Record<string, string> = {
    ...commonRuntimeFiles(import.meta.url),
    'runtime/vue2/vue.js': packageFile(
      join(packages, 'renderer/vue2/package.json'),
      'vue',
      'dist/vue.runtime.js',
    ),
    'runtime/vue3/vue.js': packageFile(
      join(packages, 'renderer/vue3/package.json'),
      'vue',
      'dist/vue.runtime.global.js',
    ),
  }
  for (const version of ['vue2', 'vue3']) {
    const dist = join(packages, 'renderer', version, 'dist')
    files[`runtime/${version}/renderer.js`] = join(dist, 'renderer.umd.js')
    files[`runtime/${version}/simulator.js`] = join(dist, 'simulator.umd.js')
    files[`runtime/${version}/simulator.css`] = dev
      ? join(packages, 'renderer/vue-core/src/simulator/simulator.css')
      : join(dist, 'simulator.css')
  }
  const reactSimulator = packageFile(
    import.meta.url,
    '@cdlab996/lowcode-react-simulator-renderer',
    'dist',
  )
  files['runtime/react/simulator.js'] = join(
    reactSimulator,
    'js/react-simulator-renderer.js',
  )
  files['runtime/react/simulator.css'] = join(
    reactSimulator,
    'css/react-simulator-renderer.css',
  )
  files['runtime/react/renderer.js'] = packageFile(
    import.meta.url,
    '@cdlab996/lowcode-react-renderer',
    'dist/js/react-renderer.js',
  )
  for (const material of [
    'antd',
    'antd-vue1',
    'element-ui',
    'vant2',
    'antd-vue4',
    'element-plus',
    'vant4',
  ]) {
    files[`materials/${material}`] = join(
      packages,
      'materials',
      material,
      'dist',
    )
  }
  return files
}

/**
 * Whether a file of a runtime directory is served and copied. A material:
 * `index.js`, `index.css`, `meta.js`, `assets.json` (the code generator reads
 * the imports, `codegen`, from it) and the screenshots (not its `.min`
 * copies).
 */
function isPublished(route: string, file: string) {
  if (route.startsWith('materials/')) {
    return /^(index\.(js|css)|meta\.js|assets\.json|screenshots(\/.*)?)$/.test(
      file,
    )
  }
  return true
}

/**
 * Monaco's editor worker: Monaco points at its entry with
 * `new URL(<file>, import.meta.url)`, which Vite copies as a plain asset with
 * its imports unresolved; bundle it as a worker instead.
 */
const monacoEditorWorker: Plugin = {
  name: 'designer:monaco-editor-worker',
  enforce: 'pre',
  transform(code, id) {
    if (!id.endsWith('/editor/browser/services/editorWorkerService.js')) return
    const entry = "'../../common/services/editorWebWorkerMain.js'"
    const reference = `new URL(${entry}, import.meta.url)`
    if (!code.includes(reference)) {
      throw new Error(`Monaco's editor worker is no longer ${reference}`)
    }
    return `import editorWorkerUrl from ${entry.slice(0, -1)}?worker&url';\n${code.replace(
      reference,
      'new URL(editorWorkerUrl, import.meta.url)',
    )}`
  },
}

export default defineConfig(({ mode }) => ({
  resolve: {
    alias: [
      { find: '@', replacement: resolve(here, 'src') },
      // Webpack-era styles of the official plugins import packages as `~pkg`
      { find: /^~(?=[@\w])/, replacement: '' },
      // The code editors import Monaco: the languages they use (src/monaco.ts)
      { find: /^monaco-editor$/, replacement: resolve(here, 'src/monaco.ts') },
    ],
  },
  // Some dependencies of the official plugins read Node's `global`
  define: { global: 'window' },
  // The plugins and setters are React components rendered by the engine's React
  oxc: { jsx: { runtime: 'classic' } },
  plugins: [
    tailwindcss(),
    monacoEditorWorker,
    designerRuntime({
      root: here,
      files: runtimeFiles(mode === 'development'),
      isPublished,
      dev: mode === 'development',
    }),
  ],
  // Monaco's language workers import their chunks
  worker: { format: 'es' },
  build: {
    // `pnpm dev` builds in development mode
    minify: mode !== 'development',
    rolldownOptions: {
      // "use client" of React packages means nothing in a browser bundle
      onLog(level, log, handler) {
        if (log.code === 'MODULE_LEVEL_DIRECTIVE') return
        handler(level, log)
      },
      input: {
        index: resolve(here, 'index.html'),
        preview: resolve(here, 'preview.html'),
      },
    },
  },
}))
