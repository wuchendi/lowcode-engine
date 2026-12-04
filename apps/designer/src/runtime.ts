/** Runtime of the canvas, from `?runtime=vue2|vue3|react` (default `react`). */
export type Runtime = 'vue2' | 'vue3' | 'react'

export const RUNTIMES: Runtime[] = ['vue2', 'vue3', 'react']

const param = new URLSearchParams(window.location.search).get('runtime')

export const runtime: Runtime = RUNTIMES.includes(param as Runtime)
  ? (param as Runtime)
  : 'react'

export const isVue = runtime !== 'react'

/** Files served under `/runtime/` (see vite.config.mts). */
export const runtimeFiles = isVue
  ? {
      vue: `/runtime/${runtime}/vue.js`,
      renderer: `/runtime/${runtime}/renderer.js`,
      simulator: [
        `/runtime/${runtime}/simulator.js`,
        `/runtime/${runtime}/simulator.css`,
      ],
    }
  : {
      renderer: '/runtime/react/renderer.js',
      simulator: [
        '/runtime/react/simulator.css',
        '/runtime/react/simulator.js',
      ],
    }
