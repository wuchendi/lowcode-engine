import { createRequire } from 'node:module'
import { defineConfig } from 'vite'
import { globals, PAGE_GLOBALS } from '../../../scripts/vite/globals'

export default defineConfig({
  plugins: [
    globals({
      ...PAGE_GLOBALS,
      antd: 'antd',
      '@ant-design/icons': 'icons',
      dayjs: 'dayjs',
      '@cdlab996/lowcode-engine': 'AliLowCodeEngine',
    }),
  ],
  // The setters are React components rendered by the engine's React
  oxc: { jsx: { runtime: 'classic' } },
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
    global: 'window',
  },
  resolve: {
    alias: [
      // @cdlab996/lowcode-utils needs Node's events
      {
        find: /^events$/,
        replacement: createRequire(import.meta.url).resolve('events/'),
      },
      { find: /^~(?=[@\w])/, replacement: '' },
    ],
  },
  build: {
    target: 'es2018',
    lib: {
      entry: './src/index.tsx',
      formats: ['iife'],
      // The entry assigns `window.AliLowCodeEngineExt` itself
      name: '__lowcodeEngineExt',
      fileName: () => 'engine-ext.js',
      cssFileName: 'engine-ext',
    },
    rolldownOptions: { output: { exports: 'named' } },
  },
})
