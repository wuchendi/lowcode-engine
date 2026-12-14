import { realpathSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

const path = (p: string) => fileURLToPath(new URL(p, import.meta.url))
const real = (p: string) => realpathSync(path(p))

/**
 * One project per Vue version. Both run the core suites against their own
 * `vue` / `vue-router` and adapter; Vue 2 also runs the suites of its
 * version-internal modules.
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
        // A directory alias resolves to `main`, the CommonJS build of
        // vue-router 3, which has no named `RouterView` export
        replacement:
          real(`./packages/renderer/${version}/node_modules/vue-router`) +
          (version === 'vue2' ? '/dist/vue-router.esm.js' : ''),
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
    // One jsdom per file without one worker per file
    pool: 'vmThreads' as const,
    include: [
      'packages/renderer/vue-core/tests/**/*.test.ts',
      ...(version === 'vue2'
        ? ['packages/renderer/vue2/tests/**/*.test.ts']
        : []),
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
    environment: 'node',
    include: ['packages/materials/*/tests/**/*.test.ts'],
  },
}

/** The framework-agnostic protocol helpers (DOM for the asset loader). */
const protocol = {
  test: {
    name: 'protocol',
    environment: 'node',
    include: ['packages/protocol/tests/**/*.test.ts'],
  },
}

/** The reactive scheduler and its React bindings. */
const shared = {
  test: {
    name: 'shared',
    environment: 'jsdom',
    include: ['packages/shared/tests/**/*.test.{ts,tsx}'],
  },
}

/** The framework-free runtime the renderers share (DOM for the CSS). */
const rendererCore = {
  test: {
    name: 'renderer-core',
    environment: 'jsdom',
    include: ['packages/renderer/core/tests/**/*.test.ts'],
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

/** Repository-wide checks (locale key parity). */
const repo = {
  test: {
    name: 'repo',
    environment: 'node',
    include: ['tests/**/*.test.ts'],
  },
}

/**
 * One project per engine package that has tests, in jsdom by default. Rooted
 * in the package so that oxc picks up its tsconfig (JSX runtime).
 */
const engine = (
  name: string,
  include: string,
  setupFiles: string[] = [],
  dir = `packages/engine/${name}`,
  environment: 'jsdom' | 'node' = 'jsdom',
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
      {
        // The ESM build: the vm pools' require() of the CommonJS build
        // misses Node's ESM interop for @ant-design/colors/es/generate
        find: /^@ant-design\/icons$/,
        replacement: `${real('./packages/engine/editor-core/node_modules/@ant-design/icons')}/es/index.js`,
      },
    ],
  },
  // Test files are outside the packages' tsconfig `include`
  oxc: { jsx: { runtime: 'automatic' as const, development: false } },
  test: {
    name: `engine-${name}`,
    environment,
    // One jsdom per file without one worker per file
    pool: 'vmThreads' as const,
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
      engine('plugin-command', 'tests/**/*.test.{ts,tsx}'),
      engine('engine', 'tests/**/*.test.{ts,tsx}'),
      engine('plugin-outline-pane', 'tests/**/*.test.{ts,tsx}'),
      engine('shell', 'tests/**/*.test.{ts,tsx}'),
      engine(
        'utils',
        'tests/**/*.test.{ts,tsx}',
        ['@testing-library/jest-dom/vitest'],
        'packages/engine/utils',
        'node',
      ),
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
      shared,
      rendererCore,
      project('vue2'),
      project('vue3'),
      plugins,
      designer,
      materials,
      tools,
      repo,
    ],
  },
})
