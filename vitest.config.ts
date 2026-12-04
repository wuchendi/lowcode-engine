import { realpathSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

const path = (p: string) => fileURLToPath(new URL(p, import.meta.url))
const real = (p: string) => realpathSync(path(p))

/**
 * One project per Vue version. Both run the core suites against their own
 * `vue` / `vue-router` and adapter; each also runs its adapter's suites.
 */
const project = (version: 'vue2' | 'vue3') => ({
  resolve: {
    alias: [
      {
        find: /^vue$/,
        replacement: real(`./packages/renderer/${version}/node_modules/vue`),
      },
      {
        find: /^vue-router$/,
        replacement: real(
          `./packages/renderer/${version}/node_modules/vue-router`,
        ),
      },
      {
        find: /^@cdlab996\/lowcode-vue-core$/,
        replacement: path('./packages/renderer/vue-core/src/index.ts'),
      },
    ],
    dedupe: ['vue', 'vue-router'],
  },
  test: {
    name: version,
    environment: 'jsdom',
    include: [
      'packages/renderer/vue-core/tests/**/*.test.ts',
      `packages/renderer/${version}/tests/**/*.test.ts`,
    ],
    setupFiles: [
      path(`./packages/renderer/vue-core/tests/setup/${version}.ts`),
    ],
  },
})

/** Pure modules of the designer plugins. */
const plugins = {
  test: {
    name: 'plugins',
    environment: 'node',
    include: ['packages/plugins/*/tests/**/*.test.ts'],
  },
}

/** Pure modules of the designer app. */
const designer = {
  test: {
    name: 'designer',
    environment: 'node',
    include: ['apps/designer/tests/**/*.test.ts'],
  },
}

/** Material metas checked against their component libraries. */
const materials = {
  test: {
    name: 'materials',
    environment: 'jsdom',
    include: ['packages/materials/*/tests/**/*.test.ts'],
  },
}

/** The framework-agnostic protocol helpers (DOM for the asset loader). */
const protocol = {
  test: {
    name: 'protocol',
    environment: 'jsdom',
    include: ['packages/protocol/tests/**/*.test.ts'],
  },
}

/** Node tooling: the material builder and the project scaffold. */
const tools = {
  test: {
    name: 'tools',
    environment: 'node',
    include: ['packages/tools/*/tests/**/*.test.ts'],
  },
}

/**
 * One project per engine package that has tests, in jsdom. Rooted in the
 * package so that oxc picks up its tsconfig (JSX runtime).
 */
const engine = (
  name: string,
  include: string,
  setupFiles: string[] = [],
  dir = `packages/engine/${name}`,
) => ({
  root: path(`./${dir}`),
  resolve: {
    // Engine packages from their sources: tests need no build
    conditions: ['source'],
    // Tests import designer sources as `designer/src/...`
    alias: [
      {
        find: /^designer\/(.*)$/,
        replacement: path('./packages/engine/designer/$1'),
      },
    ],
  },
  // Test files are outside the packages' tsconfig `include`
  oxc: { jsx: { runtime: 'automatic' as const, development: false } },
  test: {
    name: `engine-${name}`,
    environment: 'jsdom',
    globals: true,
    include: [include],
    setupFiles,
  },
})

export default defineConfig({
  test: {
    projects: [
      engine('designer', 'tests/**/*.test.{ts,tsx}'),
      engine('editor-core', 'test/**/*.test.{ts,tsx}'),
      engine('editor-skeleton', 'tests/**/*.test.{ts,tsx}'),
      engine('engine', 'tests/**/*.test.{ts,tsx}'),
      engine('shell', 'tests/**/*.test.{ts,tsx}'),
      engine('utils', 'tests/**/*.test.{ts,tsx}', [
        '@testing-library/jest-dom/vitest',
      ]),
      engine(
        'react-core',
        'tests/core/**/*.test.{ts,tsx}',
        [
          './tests/core/fixtures/unhandled-rejection.ts',
          './tests/core/setup.ts',
        ],
        'packages/renderer/react',
      ),
      engine(
        'react',
        'tests/renderer/**/*.test.{ts,tsx}',
        [],
        'packages/renderer/react',
      ),
      engine(
        'react-simulator',
        'tests/simulator/**/*.test.{ts,tsx}',
        ['./tests/simulator/utils/host.ts'],
        'packages/renderer/react',
      ),
      protocol,
      project('vue2'),
      project('vue3'),
      plugins,
      designer,
      materials,
      tools,
    ],
  },
})
