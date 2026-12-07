import {
  globals,
  PAGE_GLOBALS,
} from '@cdlab996/lowcode-material-builder/globals'
import { defineConfig } from 'vite'
import pkg from './package.json' with { type: 'json' }

// The browser bundle: the whole engine as `window.LowCodeEngine`, with its
// styles in one stylesheet. Runs after tsdown, which owns `dist/index.*`.
export default defineConfig({
  plugins: [
    globals({
      ...PAGE_GLOBALS,
      antd: 'antd',
      '@ant-design/icons': 'icons',
      dayjs: 'dayjs',
      moment: 'moment',
    }),
  ],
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
      name: 'LowCodeEngine',
      formats: ['umd'],
      fileName: () => 'js/engine-core.js',
      cssFileName: 'css/engine-core',
    },
    rolldownOptions: {
      output: { exports: 'named' },
    },
  },
})
