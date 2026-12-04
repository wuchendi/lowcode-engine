import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import type { Rolldown } from 'tsdown'
import { defineConfig } from 'tsdown'

/** `import source from './file?raw'`: the file's contents as a string. */
const raw: Rolldown.Plugin = {
  name: 'raw',
  resolveId(source, importer) {
    if (!source.endsWith('?raw') || !importer) return null
    return `${resolve(dirname(importer), source.slice(0, -4))}?raw`
  },
  load(id) {
    if (!id.endsWith('?raw')) return null
    return `export default ${JSON.stringify(readFileSync(id.slice(0, -4), 'utf8'))}`
  },
}

export default defineConfig((options) => [
  {
    entry: ['./src/index.ts', './src/source.ts'],
    format: ['esm'],
    platform: 'neutral',
    target: 'ES2020',
    dts: true,
    clean: !options.watch,
    plugins: [raw],
  },
  {
    entry: ['./src/cli.ts'],
    format: ['esm'],
    platform: 'node',
    target: 'node24',
    dts: false,
    clean: false,
    plugins: [raw],
  },
])
