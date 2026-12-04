import { createRequire } from 'node:module'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import {
  commonRuntimeFiles,
  designerRuntime,
  isMonacoPublished,
  packageFile,
  packages,
} from '../../scripts/vite/designer'

const here = dirname(fileURLToPath(import.meta.url))

/**
 * Files served at runtime: the common ones, the React simulator and renderer
 * bundles and the antd materials.
 */
function runtimeFiles(): Record<string, string> {
  const simulator = packageFile(
    import.meta.url,
    '@cdlab996/lowcode-react-simulator-renderer',
    'dist',
  )
  return {
    ...commonRuntimeFiles(import.meta.url),
    'runtime/react/simulator.js': join(
      simulator,
      'js/react-simulator-renderer.js',
    ),
    'runtime/react/simulator.css': join(
      simulator,
      'css/react-simulator-renderer.css',
    ),
    'runtime/react/renderer.js': packageFile(
      import.meta.url,
      '@cdlab996/lowcode-react-renderer',
      'dist/js/react-renderer.js',
    ),
    'materials/antd': join(packages, 'materials', 'antd', 'dist'),
  }
}

/**
 * Whether a file of a runtime directory is served and copied. Monaco:
 * javascript / typescript / json / css in the setters, the schema and the
 * data source panes. The antd materials: `index.js`, `meta.js` and the
 * screenshots (not the `.min` copies).
 */
function isPublished(route: string, file: string) {
  if (route === 'runtime/monaco/vs') {
    return isMonacoPublished(
      file,
      ['typescript', 'json', 'css'],
      ['javascript', 'typescript', 'css'],
    )
  }
  if (route === 'materials/antd') {
    return /^(index\.js|meta\.js|screenshots(\/.*)?)$/.test(file)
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
      files: runtimeFiles(),
      isPublished,
      dev: mode === 'development',
    }),
  ],
  build: {
    // `pnpm dev` builds in development mode
    minify: mode !== 'development',
    rolldownOptions: {
      input: {
        index: resolve(here, 'index.html'),
        preview: resolve(here, 'preview.html'),
      },
    },
  },
}))
