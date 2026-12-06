import {
  clearPage,
  collectErrors,
  collectExternalRequests,
  expect,
  insert,
  isVue,
  openDesigner,
  pageSelector,
  showPanel,
  test,
  textNode,
  topButton,
} from './designer'

test('loads the designer and renders the sample page', async ({
  page,
  runtime,
}) => {
  const errors = collectErrors(page)
  const frame = await openDesigner(page, runtime)
  const root = frame.locator(pageSelector(runtime))
  // The sample welcome page: its title, its counter state, its buttons
  await expect(root.locator('button')).toHaveText(['点我 +1', /重\s?置/])
  await expect(root).toContainText('欢迎使用低代码引擎')
  await expect(root).toContainText('按钮已点击 0 次')
  // The canvas styles (a file, not the directory a misconfigured copy makes)
  const css = await page.request.get(`/runtime/${runtime}/simulator.css`)
  expect(css.status()).toBe(200)
  if (isVue(runtime)) {
    expect(await css.text()).toContain('.lc-container-placeholder')
    const version = await frame.evaluate(() => window.Vue?.version)
    expect(version).toMatch(new RegExp(`^${runtime.slice(3)}\\.`))
  }
  expect(errors).toEqual([])
})

test('loads nothing from third-party hosts', async ({
  page,
  baseURL,
  runtime,
}) => {
  const external = collectExternalRequests(page, baseURL)
  await openDesigner(page, runtime)
  // The panels with their own assets: component screenshots, the editor
  for (const panel of ['componentsPane', 'codeEditor', 'dataSourcePane']) {
    await showPanel(page, panel)
    await page.waitForTimeout(2000)
  }
  expect([...external]).toEqual([])
})

test('saves the page and restores it on reload', async ({ page, runtime }) => {
  await openDesigner(page, runtime)
  await insert(page, textNode(runtime, 'Saved button'))
  await topButton(page, '保存到本地').click()
  const frame = await openDesigner(page, runtime)
  await expect(frame.getByText('Saved button')).toBeVisible()
})

test('renders a vant icon with its bundled font', { tag: '@vue' }, async ({
  page,
  baseURL,
  runtime,
}) => {
  const external = collectExternalRequests(page, baseURL)
  const frame = await openDesigner(page, runtime)
  await clearPage(page)
  await insert(page, { componentName: 'VanIcon', props: { name: 'star' } })
  await expect(frame.locator('.lc-page .van-icon-star')).toBeVisible()
  await expect
    .poll(() =>
      frame.evaluate(async () => {
        await document.fonts.ready
        return [...document.fonts]
          .filter((font) => font.family.replace(/["']/g, '') === 'vant-icon')
          .map((font) => font.status)
      }),
    )
    .toContain('loaded')
  expect([...external]).toEqual([])
})

test('type-checks the page code against the Vue typings', {
  tag: '@vue',
}, async ({ page, runtime }) => {
  await openDesigner(page, runtime)
  await showPanel(page, 'codeEditor')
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

test.describe('React designer', { tag: '@react' }, () => {
  test('sets the style of the page', async ({ page, runtime }) => {
    await openDesigner(page, runtime)
    await page.evaluate(() =>
      window.LowCodeEngine.project.currentDocument.root.select(),
    )
    const tabs = page.locator('.lc-right-area .ant-tabs-tab')
    await expect(tabs).toHaveText(['属性', '样式'])
    await tabs.nth(1).click()
    await expect(page.locator('.lc-right-area')).toContainText('行内样式')
    // the inline style can be bound to a variable from its group header
    await expect(
      page.locator('.lc-right-area .lc-block-field .lc-setter-actions').first(),
    ).toBeInViewport({ ratio: 1 })
  })

  test('fits the settings pane without a horizontal scrollbar', async ({
    page,
    runtime,
  }) => {
    await openDesigner(page, runtime)
    await page.evaluate(() =>
      window.LowCodeEngine.project.currentDocument
        .getNodeById('node_button')
        .select(),
    )
    const tabs = page.locator('.lc-right-area .ant-tabs-tab')
    for (let i = 0; i < 4; i++) {
      await tabs.nth(i).click()
      await page.waitForTimeout(300)
      // Any scroll container of the pane wider than its box
      const overflow = await page.locator('.lc-right-area').evaluate((area) =>
        [area, ...area.querySelectorAll('*')]
          .filter((el) => {
            const { overflowX } = getComputedStyle(el)
            return (
              el.getBoundingClientRect().width > 0 &&
              (overflowX === 'auto' || overflowX === 'scroll')
            )
          })
          .map((el) => el.scrollWidth - el.clientWidth)
          .reduce((max, value) => Math.max(max, value), 0),
      )
      expect(overflow, await tabs.nth(i).innerText()).toBeLessThanOrEqual(0)
    }
  })

  test('scrolls the components pane', async ({ page, runtime }) => {
    await openDesigner(page, runtime)
    await showPanel(page, 'componentsPane')
    const pane = page.locator('.lowcode-component-panel')
    await pane.getByRole('tab', { name: 'Ant Design 组件' }).click()
    const list = pane.getByRole('tabpanel')
    await expect(list.getByText('通用', { exact: true })).toBeVisible()
    const last = list.locator('.snippet').last()
    await expect(last).toBeAttached()
    await expect(last).not.toBeInViewport()
    await list.locator('.snippet').first().hover()
    await page.mouse.wheel(0, 20000)
    await expect(last).toBeInViewport()

    // the search results scroll too
    await pane.getByPlaceholder('搜索组件').fill('a')
    const found = pane.locator('.snippet').last()
    await expect(found).not.toBeInViewport()
    await pane.locator('.snippet').first().hover()
    await page.mouse.wheel(0, 20000)
    await expect(found).toBeInViewport()
  })

  test('lists the antd materials in the components pane', async ({
    page,
    runtime,
  }) => {
    await openDesigner(page, runtime)
    await showPanel(page, 'componentsPane')
    const pane = page.locator('.lowcode-component-panel')
    await pane.getByRole('tab', { name: 'Ant Design 组件' }).click()
    const snippets = pane.getByRole('tabpanel').locator('.snippet')
    await expect(snippets.first()).toBeVisible()
    expect(await snippets.count()).toBeGreaterThan(80)
  })

  test('renders an inserted component and edits it in the settings pane', async ({
    page,
    runtime,
  }) => {
    const frame = await openDesigner(page, runtime)
    await page.evaluate(() => {
      const doc = window.LowCodeEngine.project.currentDocument
      const node = doc.insertNode(doc.root, {
        componentName: 'Input',
        props: { placeholder: 'e2e input' },
      })
      node.select()
    })
    const input = frame.locator('input[placeholder="e2e input"]')
    await expect(input).toBeVisible()
    // The settings pane shows the props of the selected node
    const settings = page.locator('.lc-settings-main')
    await expect(settings).toContainText('输入框')
    await expect(settings).toContainText('placeholder')
    await page.evaluate(() => {
      const [node] =
        window.LowCodeEngine.project.currentDocument.selection.getNodes()
      node.setPropValue('placeholder', 'edited')
    })
    await expect(frame.locator('input[placeholder="edited"]')).toBeVisible()
  })
})
