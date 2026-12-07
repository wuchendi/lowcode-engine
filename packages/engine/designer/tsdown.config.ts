import { defineConfig } from 'tsdown'

// Published build. Inside the repository the package exports its sources
// (package.json "exports"); "publishConfig" points the published package at
// this output. Dependencies and peers stay external.
export default defineConfig({
  entry: { index: './src/index.ts' },
  format: ['esm'],
  platform: 'browser',
  fixedExtension: true,
  target: 'ES2018',
  dts: true,
  clean: true,
  // The package's styles, compiled into one stylesheet
  css: { fileName: 'index.css' },
  // The device frames its `url()`s point at, next to the stylesheet
  copy: [
    'src/builtin-simulator/iphonex.png',
    'src/builtin-simulator/iphone6.png',
  ],
})
