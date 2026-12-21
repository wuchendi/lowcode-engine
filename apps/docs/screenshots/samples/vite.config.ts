import { lowcodeMaterial } from '@cdlab996/lowcode-material-builder'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

/** The sample of the material tutorial, as a project of `lowcode-material`. */
export default defineConfig({
  build: { outDir: '../../../../test-results/docs-samples/material' },
  plugins: [
    vue(),
    lowcodeMaterial({ entry: '../../snippets/materials/panel/index.ts' }),
  ],
})
