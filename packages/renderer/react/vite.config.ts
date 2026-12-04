import { defineConfig } from 'vite'
import { globals, PAGE_GLOBALS } from '../../../scripts/vite/globals'

// The browser bundle, as `window.AliLowCodeReactRenderer`. Runs after tsdown, which owns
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
      name: 'AliLowCodeReactRenderer',
      formats: ['umd'],
      fileName: () => 'js/react-renderer.js',
      cssFileName: 'css/react-renderer',
    },
    rolldownOptions: { output: { exports: 'named' } },
  },
})
