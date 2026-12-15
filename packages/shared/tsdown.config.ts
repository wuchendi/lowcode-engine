import { defineConfig } from 'tsdown'

// Published build. Inside the repository the package exports its sources
// under the `source` condition (package.json "exports") and this output
// otherwise; "publishConfig" points the published package at it.
export default defineConfig({
  entry: {
    index: './src/index.ts',
    canvas: './src/canvas/index.ts',
    react: './src/react/index.ts',
  },
  format: ['esm'],
  platform: 'neutral',
  fixedExtension: true,
  target: 'ES2018',
  dts: true,
  clean: true,
})
