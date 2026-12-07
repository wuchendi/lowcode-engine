import { lowcodeMaterial } from '@cdlab996/lowcode-material-builder'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    lowcodeMaterial({
      sourceMap: false,
      assetsConfig: {
        builtinAssets: {
          packages: [],
          components: [],
        },
      },
    }),
  ],
  resolve: {
    // ant-design-vue 1 reads moment as a namespace, which its ES build is not
    alias: [{ find: /^moment$/, replacement: 'moment/moment.js' }],
  },
})
