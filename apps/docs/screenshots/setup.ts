import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import {
  globals,
  PAGE_GLOBALS,
} from '@cdlab996/lowcode-material-builder/globals'
import { build } from 'vite'

const path = (name: string) => fileURLToPath(new URL(name, import.meta.url))

/** Builds the samples that the images show in the designer. */
export default async function setup() {
  await build({
    configFile: false,
    logLevel: 'error',
    define: { 'process.env.NODE_ENV': '"production"' },
    plugins: [
      globals({
        ...PAGE_GLOBALS,
        antd: 'antd',
        '@ant-design/icons': 'icons',
        '@cdlab996/lowcode-engine': 'LowCodeEngine',
      }),
    ],
    build: {
      outDir: path('../../../test-results/docs-samples/plugins'),
      emptyOutDir: true,
      minify: false,
      lib: {
        entry: path('./samples/plugins.ts'),
        name: 'DocsSamples',
        formats: ['iife'],
        fileName: () => 'plugins.js',
      },
    },
  })
  execFileSync(
    process.execPath,
    [
      path('../../../packages/tools/material-builder/dist/cli.mjs'),
      'build',
      '--clean',
    ],
    { cwd: path('./samples'), stdio: 'pipe' },
  )
}
