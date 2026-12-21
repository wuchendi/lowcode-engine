import { lowcodeMaterial } from '@cdlab996/lowcode-material-builder'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    lowcodeMaterial({
      entry: 'src/index.ts',
      metaDir: 'src',
      assetsConfig: { baseUrl: 'https://cdn.example.com/{name}@{version}' },
    }),
  ],
})
