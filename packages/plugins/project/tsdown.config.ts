import tailwindcss from '@tailwindcss/postcss'
import { defineConfig } from 'tsdown'

// Published build. Inside the repository the package exports its sources
// (package.json "exports"); "publishConfig" points the published package at
// this output. Dependencies and peers stay external.
export default defineConfig({
  entry: { index: './src/index.tsx', runtime: './src/runtime.ts' },
  format: ['esm'],
  platform: 'browser',
  fixedExtension: true,
  target: 'ES2018',
  dts: true,
  clean: true,
  css: {
    fileName: 'index.css',
    inject: true,
    transformer: 'postcss',
    postcss: { plugins: [tailwindcss()] },
  },
})
