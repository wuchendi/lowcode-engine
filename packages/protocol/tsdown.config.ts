import type { UserConfig } from 'tsdown'
import { defineConfig } from 'tsdown'

// Published build. Inside the repository the package exports its sources
// under the `source` condition (package.json "exports") and this output
// otherwise; "publishConfig" points the published package at it.
const shared: UserConfig = {
  format: ['esm'],
  platform: 'neutral',
  fixedExtension: true,
  target: 'ES2018',
  dts: true,
}

export default defineConfig([
  { ...shared, entry: { index: './src/index.ts' }, clean: true },
  // The data source core on its own: one file without imports, which the
  // code generator copies into generated projects. A separate build, so no
  // chunk is shared with the main entry.
  {
    ...shared,
    entry: { 'data-source': './src/data-source/index.ts' },
    clean: false,
  },
])
