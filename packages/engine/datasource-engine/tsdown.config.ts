import { defineConfig } from 'tsdown'

// Published build. Inside the repository the package exports its sources
// (package.json "exports"); "publishConfig" points the published package at
// this output. Dependencies and peers stay external.
export default defineConfig({
  entry: {
    index: './src/index.ts',
    interpret: './src/interpret/index.ts',
    runtime: './src/runtime/index.ts',
  },
  format: ['esm'],
  platform: 'neutral',
  fixedExtension: true,
  target: 'ES2018',
  dts: true,
  clean: true,
})
