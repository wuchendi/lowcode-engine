import { expect, test } from '@playwright/test'
import {
  clearPage,
  collectErrors,
  collectExternalRequests,
  openDesigner,
} from './designer'

for (const vue of [2, 3] as const) {
  test.describe(`Vue ${vue}`, () => {
    test('loads the designer and renders the page', async ({ page }) => {
      const errors = collectErrors(page)
      const frame = await openDesigner(page, vue)
      await expect(frame.locator('.lc-page')).not.toBeEmpty()
      // The canvas styles (a file, not the directory a misconfigured copy makes)
      const css = await page.request.get(`/runtime/vue${vue}/simulator.css`)
      expect(css.status()).toBe(200)
      expect(await css.text()).toContain('.lc-container-placeholder')
      const runtime = await frame.evaluate(() => window.Vue?.version)
      expect(runtime).toMatch(new RegExp(`^${vue}\\.`))
      expect(errors).toEqual([])
    })

    test('loads nothing from third-party hosts', async ({ page, baseURL }) => {
      const external = collectExternalRequests(page, baseURL)
      await openDesigner(page, vue)
      // The panels with their own assets: component screenshots, the editor
      for (const panel of ['componentsPane', 'codeEditor']) {
        await page.evaluate(
          (name) => window.LowCodeEngine.skeleton.showPanel(name),
          panel,
        )
        await page.waitForTimeout(2000)
      }
      expect([...external]).toEqual([])
    })

    test('renders a vant icon with its bundled font', async ({
      page,
      baseURL,
    }) => {
      const external = collectExternalRequests(page, baseURL)
      const frame = await openDesigner(page, vue)
      await clearPage(page)
      await page.evaluate(() => {
        const doc = window.LowCodeEngine.project.currentDocument
        doc.insertNode(doc.root, {
          componentName: 'VanIcon',
          props: { name: 'star' },
        })
      })
      await expect(frame.locator('.lc-page .van-icon-star')).toBeVisible()
      await expect
        .poll(() =>
          frame.evaluate(async () => {
            await document.fonts.ready
            return [...document.fonts]
              .filter(
                (font) => font.family.replace(/["']/g, '') === 'vant-icon',
              )
              .map((font) => font.status)
          }),
        )
        .toContain('loaded')
      expect([...external]).toEqual([])
    })

    test('type-checks the page code against the Vue typings', async ({
      page,
    }) => {
      await openDesigner(page, vue)
      await page.evaluate(() =>
        window.LowCodeEngine.skeleton.showPanel('codeEditor'),
      )
      await page.waitForFunction(() =>
        window.monaco?.editor
          .getModels()
          .some((model: { uri: { path: string } }) =>
            model.uri.path.startsWith('/node_modules/vue/'),
          ),
      )
      const code = [
        "import { computed, ref } from 'vue'",
        'const n = ref(1)',
        'const text: string = computed(() => n.value * 2).value',
        'export { text }',
      ].join('\n')
      const diagnostics = await page.evaluate(async (code) => {
        const { monaco } = window
        const uri = monaco.Uri.parse('file:///e2e.ts')
        const model = monaco.editor.createModel(code, 'typescript', uri)
        const worker = await monaco.typescript.getTypeScriptWorker()
        const client = await worker(uri)
        const found = await client.getSemanticDiagnostics(uri.toString())
        model.dispose()
        return found.map((d: { code: number }) => d.code)
      }, code)
      // Only the deliberate number -> string error
      expect(diagnostics).toEqual([2322])
    })
  })
}

declare global {
  interface Window {
    Vue?: { version: string }
  }
}
