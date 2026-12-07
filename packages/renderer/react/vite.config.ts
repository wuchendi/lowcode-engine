import {
  globals,
  PAGE_GLOBALS,
} from '@cdlab996/lowcode-material-builder/globals'
import { defineConfig } from 'vite'

// The browser bundles: the renderer as `window.LowCodeReactRenderer`, and with
// `--mode simulator` the canvas as `window.___ReactSimulatorRenderer___`. Runs
// after tsdown, which owns `dist/index.*` and `dist/simulator.*`.
const bundles = {
  renderer: {
    entry: './src/index.ts',
    name: 'LowCodeReactRenderer',
    file: 'react-renderer',
  },
  simulator: {
    entry: './src/simulator/index.ts',
    name: '___ReactSimulatorRenderer___',
    file: 'react-simulator-renderer',
  },
}

export default defineConfig(({ mode }) => {
  const bundle = mode === 'simulator' ? bundles.simulator : bundles.renderer
  return {
    plugins: [globals(PAGE_GLOBALS)],
    // Bundle the workspace packages from their sources (with their styles)
    resolve: { conditions: ['source', 'module', 'browser', 'default'] },
    define: { 'process.env.NODE_ENV': JSON.stringify('production') },
    build: {
      emptyOutDir: false,
      sourcemap: true,
      target: 'es2018',
      cssCodeSplit: false,
      lib: {
        entry: bundle.entry,
        name: bundle.name,
        formats: ['umd'],
        fileName: () => `js/${bundle.file}.js`,
        cssFileName: `css/${bundle.file}`,
      },
      rolldownOptions: {
        output: { exports: 'named' },
        // The "use client" of React packages means nothing in a browser bundle
        checks: { moduleLevelDirective: false },
      },
    },
  }
})
