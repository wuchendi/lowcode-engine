import {
  globals,
  PAGE_GLOBALS,
} from '@cdlab996/lowcode-material-builder/globals'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    globals({
      ...PAGE_GLOBALS,
      antd: 'antd',
      '@ant-design/icons': 'icons',
      dayjs: 'dayjs',
      '@cdlab996/lowcode-engine': 'LowCodeEngine',
    }),
  ],
  // The setters are React components rendered by the engine's React
  oxc: { jsx: { runtime: 'classic' } },
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
    global: 'window',
  },
  resolve: {
    alias: [{ find: /^~(?=[@\w])/, replacement: '' }],
  },
  build: {
    target: 'es2018',
    lib: {
      entry: './src/index.tsx',
      formats: ['iife'],
      // The entry assigns `window.LowCodeEngineExt` itself
      name: '__lowcodeEngineExt',
      fileName: () => 'setters.js',
      cssFileName: 'setters',
    },
    rolldownOptions: {
      // Loaded by the page (setMonacoLoader of base-monaco-editor)
      external: ['monaco-editor'],
      output: { exports: 'named' },
    },
  },
})
