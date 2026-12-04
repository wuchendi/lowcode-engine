import { defineConfig, devices } from '@playwright/test'
import type { Runtime } from './e2e/designer'

/** The running designer, or the preview of its build (`pnpm build:designer`). */
const baseURL = process.env.DESIGNER_URL ?? 'http://localhost:5577'

/**
 * One project per designer runtime. Tests tagged `@vue`, `@vue3` or `@react`
 * cover behaviour of those runtimes only; the others run in every project.
 */
const runtimes: { runtime: Runtime; grepInvert: RegExp }[] = [
  { runtime: 'vue2', grepInvert: /@react|@vue3/ },
  { runtime: 'vue3', grepInvert: /@react/ },
  { runtime: 'react', grepInvert: /@vue/ },
]

export default defineConfig<{ runtime: Runtime }>({
  testDir: './e2e',
  // The designer loads the engine, the renderer and the materials on every page
  timeout: 5 * 60_000,
  expect: { timeout: 30_000 },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['list']] : 'list',
  use: {
    ...devices['Desktop Chrome'],
    viewport: { width: 1440, height: 900 },
    trace: 'retain-on-failure',
  },
  projects: runtimes.map(({ runtime, grepInvert }) => ({
    name: runtime,
    grepInvert,
    use: { baseURL, runtime },
  })),
  webServer: process.env.DESIGNER_URL
    ? undefined
    : {
        command: 'pnpm -C apps/designer preview',
        url: baseURL,
        reuseExistingServer: !process.env.CI,
      },
})
