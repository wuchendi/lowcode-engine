import { defineConfig, devices } from '@playwright/test'

/**
 * Follows the tutorials in a running designer and takes the images of the
 * site: `pnpm -C apps/docs screenshots`.
 */
export default defineConfig({
  testDir: './screenshots',
  globalSetup: './screenshots/setup.ts',
  timeout: 90_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  workers: 4,
  outputDir: '../../test-results/docs',
  use: {
    ...devices['Desktop Chrome'],
    viewport: { width: 1280, height: 760 },
    actionTimeout: 8_000,
    screenshot: 'only-on-failure',
    baseURL: process.env.DESIGNER_URL ?? 'http://localhost:5577',
  },
})
