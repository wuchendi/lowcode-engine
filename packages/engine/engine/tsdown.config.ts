import { defineConfig } from 'tsdown'
import pkg from './package.json' with { type: 'json' }

// Published build. Inside the repository the package exports its sources
// (package.json "exports"); "publishConfig" points the published package at
// this output. Dependencies and peers stay external.
export default defineConfig({
  entry: { index: './src/engine-core.ts' },
  format: ['esm'],
  platform: 'browser',
  fixedExtension: true,
  target: 'ES2018',
  dts: true,
  clean: true,
  define: { VERSION_PLACEHOLDER: JSON.stringify(pkg.version) },
})
