import { defineConfig } from 'vite'
import { globals, PAGE_GLOBALS } from '../../../scripts/vite/globals'

// The browser bundle, as `window.___ReactSimulatorRenderer___`. Runs after tsdown, which owns
// `dist/index.*`.
export default defineConfig({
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
      entry: './src/index.ts',
      name: '___ReactSimulatorRenderer___',
      formats: ['umd'],
      fileName: () => 'js/react-simulator-renderer.js',
      cssFileName: 'css/react-simulator-renderer',
    },
    rolldownOptions: { output: { exports: 'named' } },
  },
})
