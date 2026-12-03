import { defineConfig, devices } from '@playwright/test'

/** Running designers, or the previews of their builds (`pnpm build:designer`). */
const vueURL = process.env.DESIGNER_URL ?? 'http://localhost:5577'
const reactURL = process.env.REACT_DESIGNER_URL ?? 'http://localhost:5578'

export default defineConfig({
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
  projects: [
    { name: 'vue', testIgnore: /react\//, use: { baseURL: vueURL } },
    {
      name: 'react',
      testMatch: /react\/.*\.spec\.ts/,
      use: { baseURL: reactURL },
    },
  ],
  webServer: [
    ...(process.env.DESIGNER_URL
      ? []
      : [
          {
            command: 'pnpm -C apps/designer-vue preview',
            url: vueURL,
            reuseExistingServer: !process.env.CI,
          },
        ]),
    ...(process.env.REACT_DESIGNER_URL
      ? []
      : [
          {
            command: 'pnpm -C apps/designer-react preview',
            url: reactURL,
            reuseExistingServer: !process.env.CI,
          },
        ]),
  ],
})
