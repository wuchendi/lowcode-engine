import type { Page } from '@playwright/test'
import type { Runtime } from './designer'
import {
  test as base,
  CJK,
  clearPage,
  collectErrors,
  collectExternalRequests,
  expect,
  insert,
  isVue,
  openDesigner,
  PAGE,
  showPanel,
  topButton,
} from './designer'
import {
  button,
  checkCrudTable,
  checkDetailPage,
  checkIndependentCrudTables,
  checkLoginForm,
  checkResultPage,
  checkSearchForm,
  choose,
  clickInDialog,
  clickPreset,
  DIALOG,
  field,
  PRESETS,
  pageState,
  presetItem,
  ROWS,
} from './preset-blocks'

/** The tests, which fail on an error or a third-party request of any page. */
const test = base.extend<{ noErrors: void }>({
  noErrors: [
    async ({ page, context, baseURL }, use) => {
      const errors = collectErrors(page)
      const external = [collectExternalRequests(page, baseURL)]
      context.on('page', (preview) => {
        preview.on('pageerror', (error) => errors.push(error.message))
        preview.on('console', (message) => {
          if (message.type() === 'error') errors.push(message.text())
        })
        external.push(collectExternalRequests(preview, baseURL))
      })
      await use()
      expect(errors).toEqual([])
      expect(external.flatMap((urls) => [...urls])).toEqual([])
    },
    { auto: true },
  ],
})

/** Opens the designer with no nodes on the page; the sample's code stays. */
async function openEmpty(
  page: Page,
  runtime: Runtime,
  locale?: 'zh-CN' | 'en-US',
) {
  const frame = await openDesigner(page, runtime, locale)
  await clearPage(page)
  return frame.locator(`${PAGE}:visible`)
}

/** Drags a preset over the canvas, the mouse still down. */
async function dragPreset(page: Page, id: string) {
  await showPanel(page, 'blocksPane')
  await presetItem(page, id).hover()
  await page.mouse.down()
  const canvas = await page
    .locator('iframe.lc-simulator-content-frame')
    .boundingBox()
  if (!canvas) throw new Error('No canvas')
  const x = canvas.x + canvas.width / 2
  await page.mouse.move(x, canvas.y + 120, { steps: 10 })
  await page.mouse.move(x, canvas.y + 100, { steps: 5 })
  await expect(page.locator('.lc-insertion')).toBeVisible()
}

async function openPreview(page: Page) {
  const [preview] = await Promise.all([
    page.waitForEvent('popup'),
    topButton(page, '预览').click(),
  ])
  return preview
}

/** A card: a block of the page with its own content. */
const CARD = '.ant-card, .el-card'

/** Opens the source pane with the editor of the page code. */
async function openSource(page: Page) {
  await showPanel(page, 'codeEditor')
  await expect.poll(() => source(page)).toContain('export default')
}

/** The code in the source pane. */
const source = (page: Page): Promise<string> =>
  page.evaluate(
    () =>
      window.monaco?.editor
        .getModels()
        .map((model: { getValue(): string }) => model.getValue())
        .find((code: string) => code.includes('export default')) ?? '',
  )

const editSource = (page: Page, code: string) =>
  page.evaluate(
    (code) =>
      window.monaco.editor
        .getModels()
        .find((model: { getValue(): string }) =>
          model.getValue().includes('export default'),
        )
        .setValue(code),
    code,
  )

async function saveSource(page: Page) {
  await page
    .locator('.code-editor-pane')
    .getByRole('button', { name: '保存' })
    .click()
  await expect(page.locator('.ant-message-error')).toHaveCount(0)
}

test('lists the presets, which cannot be deleted', async ({
  page,
  runtime,
}) => {
  await page.addInitScript((runtime) => {
    if (window.origin === 'null') return
    localStorage.setItem(
      `blocks:${runtime}`,
      JSON.stringify([
        {
          id: 'own',
          name: 'Own',
          createdAt: 0,
          schema: { componentName: 'div' },
        },
      ]),
    )
  }, runtime)
  await openDesigner(page, runtime)
  await showPanel(page, 'blocksPane')
  await expect(
    page.locator('.lowcode-blocks-presets .lowcode-blocks-item'),
  ).toHaveText(PRESETS.map(([, zh]) => zh))
  await expect(page.locator('.lowcode-blocks-remove')).toHaveCount(1)
  await expect(
    page.locator('.lowcode-blocks-presets .lowcode-blocks-remove'),
  ).toHaveCount(0)
})

test('inserts every preset in the designer language', async ({
  page,
  runtime,
}) => {
  const root = await openEmpty(page, runtime, 'en-US')
  await showPanel(page, 'blocksPane')
  await expect(
    page.locator('.lowcode-blocks-presets .lowcode-blocks-item'),
  ).toHaveText(PRESETS.map(([, , en]) => en))
  for (const [id] of PRESETS) await clickPreset(page, id)
  for (const text of [
    'Search form',
    'Users',
    'Items',
    'Welcome',
    'Submitted',
  ]) {
    await expect(root).toContainText(text)
  }
  expect(await root.innerText()).not.toMatch(CJK)
  const schema = await page.evaluate(() =>
    JSON.stringify(
      window.lowcodeEngine.project.currentDocument.exportSchema().children,
    ),
  )
  expect(schema).not.toMatch(CJK)
})

test('search form', async ({ page, runtime }) => {
  const root = await openEmpty(page, runtime)
  await clickPreset(page, 'searchForm')
  await expect(field(root, '名称')).toBeVisible()

  const preview = await openPreview(page)
  await checkSearchForm(preview.locator('body'))
})

test('CRUD table, dragged', async ({ page, runtime }) => {
  const root = await openEmpty(page, runtime)
  await dragPreset(page, 'crudTable')
  await page.mouse.up()
  // The dialog stays closed
  await expect(root.locator(ROWS)).toHaveCount(5)
  await expect(
    page.frameLocator('iframe.lc-simulator-content-frame').locator(DIALOG),
  ).toHaveCount(0)

  const preview = await openPreview(page)
  await checkCrudTable(preview.locator('body'))
})

test('detail page', async ({ page, runtime }) => {
  const root = await openEmpty(page, runtime)
  await clickPreset(page, 'detailPage')
  await expect(root).toContainText('基本信息')

  const preview = await openPreview(page)
  await checkDetailPage(preview.locator('body'))
})

test('login form', async ({ page, runtime }) => {
  const root = await openEmpty(page, runtime)
  await clickPreset(page, 'loginForm')
  await expect(root).toContainText('欢迎登录')

  const preview = await openPreview(page)
  await checkLoginForm(preview.locator('body'))
})

test('result page', async ({ page, runtime }) => {
  const root = await openEmpty(page, runtime)
  await clickPreset(page, 'resultPage')
  await expect(root).toContainText('提交成功')

  const preview = await openPreview(page)
  await checkResultPage(preview.locator('body'))
})

test('two CRUD tables are independent', async ({ page, runtime }) => {
  const root = await openEmpty(page, runtime)
  await clickPreset(page, 'crudTable')
  await clickPreset(page, 'crudTable')
  await expect(root.locator(ROWS)).toHaveCount(10)

  const preview = await openPreview(page)
  const [first, second] = [0, 1].map((i) => preview.locator(CARD).nth(i))
  await checkIndependentCrudTables(first, second)
})

/** Page code that uses the names of the CRUD table for something else. */
const OWN_CODE = {
  react: `import { useState } from 'react';

export default function Page(props) {
  const [state, setState] = useState({ crudTable: 'mine', rows: 0 });

  function crudTableAdd() {
    setState({ rows: state.rows + 1 });
  }
}
`,
  vue: `import { defineComponent, ref } from 'vue';

export default defineComponent({
  setup() {
    const crudTable = ref('mine');
    const rows = ref(0);

    function crudTableAdd() {
      rows.value += 1;
    }

    return { crudTable, rows, crudTableAdd };
  },
});
`,
}

test("works next to page code with the block's names", async ({
  page,
  runtime,
}) => {
  const root = await openEmpty(page, runtime)
  const vue = isVue(runtime)
  await openSource(page)
  await editSource(page, OWN_CODE[vue ? 'vue' : 'react'])
  await saveSource(page)
  await insert(page, {
    componentName: vue ? 'ElButton' : 'Button',
    props: {
      onClick: {
        type: 'JSFunction',
        value: 'function () { this.crudTableAdd() }',
      },
    },
    children: [
      {
        type: 'JSExpression',
        value: "this.state.crudTable + ' ' + this.state.rows",
      },
    ],
  })
  await expect(root).toContainText('mine 0')
  await clickPreset(page, 'crudTable')
  await expect(root.locator(ROWS)).toHaveCount(5)
  await expect(root).toContainText('mine 0')

  const preview = await openPreview(page)
  const own = preview.getByRole('button', { name: 'mine' })
  await own.click()
  await own.click()
  await expect(own).toHaveText('mine 2')
  const dialog = preview.locator(DIALOG)
  await expect(dialog).toHaveCount(0)
  await button(preview, '新增').click()
  await field(dialog, '姓名').locator('input').fill('钱多多')
  await field(dialog, '邮箱').locator('input').fill('qian@example.com')
  await choose(field(dialog, '角色'), '编辑')
  await clickInDialog(dialog, '保存')
  await expect(preview.locator(ROWS).first()).toContainText('钱多多')
  await expect(own).toHaveText('mine 2')
})

test('undo removes a preset with its code', async ({ page, runtime }) => {
  const root = await openEmpty(page, runtime)
  // Changes less than a second apart are one history step
  await page.waitForTimeout(1500)
  const before = await pageState(page)
  await clickPreset(page, 'crudTable')
  await expect(root.locator(ROWS)).toHaveCount(5)
  const after = await pageState(page)
  expect(after.methods).toContain('crudTableSave')
  await page.waitForTimeout(1500)

  const history = (step: 'back' | 'forward') =>
    page.evaluate(
      (step) => window.lowcodeEngine.project.currentDocument.history[step](),
      step,
    )
  await history('back')
  await expect.poll(() => pageState(page)).toEqual(before)
  await expect(root.locator(ROWS)).toHaveCount(0)
  await history('forward')
  await expect.poll(() => pageState(page)).toEqual(after)
  await expect(root.locator(ROWS)).toHaveCount(5)
})

test('a cancelled drag leaves nothing behind', async ({ page, runtime }) => {
  await openEmpty(page, runtime)
  const before = await pageState(page)

  await dragPreset(page, 'crudTable')
  await page.keyboard.press('Escape')
  await page.mouse.up()
  await page.waitForTimeout(500)
  expect(await pageState(page)).toEqual(before)

  // The next insertion has the name
  await clickPreset(page, 'crudTable')
  expect((await pageState(page)).methods).toContain('crudTableSave')
})

test('the source pane has the code of the page and the block', async ({
  page,
  runtime,
}) => {
  const root = await openEmpty(page, runtime)
  await clickPreset(page, 'resultPage')
  await openSource(page)
  await expect.poll(() => source(page)).toContain('function resultPageShow(')
  expect(await source(page)).toContain('function increase()')
  // Edited and saved
  const marker = 'function resultPageShow(shown) {'
  await editSource(
    page,
    (await source(page)).replace(marker, `${marker}\n    // edited here`),
  )
  await saveSource(page)
  await expect
    .poll(async () => (await pageState(page)).code)
    .toContain('// edited here')
  expect((await pageState(page)).methods).toEqual(
    expect.arrayContaining(['increase', 'resultPageShow']),
  )
  await expect(root).toContainText('提交成功')

  const preview = await openPreview(page)
  await button(preview, '撤回申请').click()
  await expect(preview.locator('body')).toContainText('申请已撤回')
})

test('keeps the unsaved edits of the source pane', async ({
  page,
  runtime,
}) => {
  const root = await openEmpty(page, runtime)
  await openSource(page)
  const marker = 'function increase() {'
  await editSource(
    page,
    (await source(page)).replace(marker, `${marker}\n    // not saved yet`),
  )
  await clickPreset(page, 'resultPage')
  await expect(root).toContainText('提交成功')
  const { code } = await pageState(page)
  expect(code).toContain('function resultPageShow(')
  expect(code).not.toContain('// not saved yet')

  await openSource(page)
  await expect.poll(() => source(page)).toContain('function resultPageShow(')
  expect(await source(page)).toContain('// not saved yet')
  await saveSource(page)
  await expect
    .poll(async () => (await pageState(page)).code)
    .toContain('// not saved yet')
  expect((await pageState(page)).methods).toEqual(
    expect.arrayContaining(['increase', 'resultPageShow']),
  )

  const preview = await openPreview(page)
  await button(preview, '撤回申请').click()
  await expect(preview.locator('body')).toContainText('申请已撤回')
})

test('avoids the names of unsaved code', async ({ page, runtime }) => {
  const root = await openEmpty(page, runtime)
  await openSource(page)
  const marker = 'function increase() {'
  await editSource(
    page,
    (await source(page)).replace(marker, `${marker}\n    // resultPage`),
  )
  await clickPreset(page, 'resultPage')
  await expect(root).toContainText('提交成功')
  expect((await pageState(page)).methods).toContain('resultPage2Show')
})

test('goes into a page saved without source', async ({ page, runtime }) => {
  const root = await openEmpty(page, runtime)
  await page.evaluate(() => {
    const { project } = window.lowcodeEngine
    project.currentDocument.importSchema({
      componentName: 'Page',
      id: 'node_page',
      fileName: '/',
      props: { style: { paddingTop: '33px' } },
      state: { user: { name: 'Ada', tags: ['x', 'y'] }, empty: '' },
      children: [
        {
          componentName: 'p',
          children: [
            {
              type: 'JSExpression',
              // The React canvas gets the state after its first render
              value:
                "this.state.user?.name + ' ' + this.state.user?.tags.join('+')",
            },
          ],
        },
      ],
    })
    project.simulatorHost.renderer.rerender()
  })
  await expect(root).toContainText('Ada x+y')
  const padding = () =>
    root.evaluate((element) => getComputedStyle(element).paddingTop)
  const styled = await padding()
  await clickPreset(page, 'resultPage')
  await expect(root).toContainText('提交成功')
  await expect(root).toContainText('Ada x+y')
  expect(await padding()).toBe(styled)

  const preview = await openPreview(page)
  await expect(preview.locator('body')).toContainText('Ada x+y')
  await button(preview, '撤回申请').click()
  await expect(preview.locator('body')).toContainText('申请已撤回')
})
