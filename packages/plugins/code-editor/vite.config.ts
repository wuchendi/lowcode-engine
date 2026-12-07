import tailwindcss from '@tailwindcss/vite'
import React from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { vue3Types } from './build/vue3-types'
import { dependencies, peerDependencies } from './package.json' with {
  type: 'json',
}

export default defineConfig({
  build: {
    target: 'es2018',
    lib: {
      entry: './src/index.tsx',
      formats: ['es'],
      fileName: () => 'index.mjs',
      cssFileName: 'style',
    },
    rollupOptions: {
      external: [
        ...Object.keys(dependencies),
        ...Object.keys(peerDependencies),
        /^@cdlab996\/lowcode-plugin-base-monaco-editor\//,
        /^@cdlab996\/lowcode-code-generator\//,
        /style\.css$/,
      ],
    },
  },
  plugins: [vue3Types(), React({ jsxRuntime: 'classic' }), tailwindcss()],
})
