import { createRequire } from 'node:module'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import {
  commonRuntimeFiles,
  designerRuntime,
  monacoPublishFilter,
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
 * Whether a file of a runtime directory is served and copied. Monaco:
 * javascript / typescript / json / css in the setters and the source panel;
 * html (`.vue`), markdown and yaml in the code generator preview. A
 * material: `index.js`, `index.css`, `meta.js`, `assets.json` (the code
 * generator reads the imports, `codegen`, from it) and the screenshots (not
 * its `.min` copies).
 */
const isMonacoPublished = monacoPublishFilter(
  packageFile(import.meta.url, 'monaco-editor', 'min/vs'),
  ['typescript', 'json', 'css', 'html'],
  ['javascript', 'typescript', 'css', 'html', 'markdown', 'yaml'],
)

function isPublished(route: string, file: string) {
  if (route === 'runtime/monaco/vs') return isMonacoPublished(file)
  if (route.startsWith('materials/')) {
    return /^(index\.(js|css)|meta\.js|assets\.json|screenshots(\/.*)?)$/.test(
      file,
    )
  }
  return true
}

export default defineConfig(({ mode }) => ({
  resolve: {
    alias: [
      { find: '@', replacement: resolve(here, 'src') },
      // Webpack-era styles of the official plugins import packages as `~pkg`
      { find: /^~(?=[@\w])/, replacement: '' },
      // lowcode-utils (ours and the official plugins' copy) needs Node's events
      {
        find: /^events$/,
        replacement: createRequire(import.meta.url).resolve('events/'),
      },
    ],
  },
  // Some dependencies of the official plugins read Node's `global`
  define: { global: 'window' },
  // The plugins and setters are React components rendered by the engine's React
  oxc: { jsx: { runtime: 'classic' } },
  plugins: [
    tailwindcss(),
    designerRuntime({
      root: here,
      files: runtimeFiles(mode === 'development'),
      isPublished,
      dev: mode === 'development',
    }),
  ],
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
