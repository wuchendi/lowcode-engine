import { globals } from '@cdlab996/lowcode-material-builder/globals'
import { defineConfig } from 'vite'

/**
 * The page globals React 19 no longer ships as UMD builds:
 * `vite build -c vite.globals.config.ts --mode react|react-dom` writes
 * `dist/js/react.js` (`window.React`) or `dist/js/react-dom.js`
 * (`window.ReactDOM`, reading `window.React`).
 */
export default defineConfig(({ mode }) => {
  const isDom = mode === 'react-dom'
  return {
    plugins: isDom ? [globals({ react: 'React' })] : [],
    define: { 'process.env.NODE_ENV': JSON.stringify('production') },
    build: {
      emptyOutDir: false,
      target: 'es2018',
      lib: {
        entry: isDom ? './src/globals/react-dom.ts' : './src/globals/react.ts',
        name: isDom ? 'ReactDOM' : 'React',
        formats: ['iife'],
        fileName: () => (isDom ? 'js/react-dom.js' : 'js/react.js'),
      },
      rolldownOptions: { output: { exports: 'default' } },
    },
  }
})
