import { ADDITIONS } from './codegen-app'
import type { Runtime } from './designer'
import {
  collectErrors,
  dialogButton,
  expect,
  insert,
  openDesigner,
  shownCode,
  test,
  textNode,
  topButton,
} from './designer'

/** The framework and the entry files of each runtime's generated project. */
const PROJECTS: Record<Runtime, { title: string; files: string[] }> = {
  vue2: {
    title: '出码（Vue 2.7）',
    files: ['package.json', 'src/main.js', 'src/pages/index.vue'],
  },
  vue3: {
    title: '出码（Vue 3）',
    files: ['package.json', 'src/main.js', 'src/pages/index.vue'],
  },
  react: {
    title: '出码（React）',
    files: ['package.json', 'src/main.jsx', 'src/pages/index.jsx'],
  },
}

test('generates the project of the page', async ({ page, runtime }) => {
  const errors = collectErrors(page)
  // A slow Monaco: the editors of the files clicked meanwhile all wait for
  // the one load (no second AMD loader)
  await page.route(
    '**/runtime/monaco/vs/editor/editor.main.js',
    async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 1500))
      await route.continue()
    },
  )
  await openDesigner(page, runtime)
  // What the app run by e2e/codegen-app.sh shows besides the sample
  if (process.env.CODEGEN_ZIP) {
    for (const addition of ADDITIONS[runtime]) await addition.add(page)
  }
  await topButton(page, '出码').click()
  await expect(page.locator('.ant-modal-title')).toHaveText(
    PROJECTS[runtime].title,
  )
  const files = page.locator('.lowcode-code-generator-files li')
  await expect(files).toContainText(PROJECTS[runtime].files)
  // Every file in the preview: its Monaco language must be served
  for (const file of await files.all()) {
    await file.click()
    await page.waitForTimeout(300)
  }
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    dialogButton(page, '下载 zip').click(),
  ])
  expect(download.suggestedFilename()).toMatch(/\.zip$/)
  // e2e/codegen-app.sh builds and runs the downloaded project
  if (process.env.CODEGEN_ZIP) await download.saveAs(process.env.CODEGEN_ZIP)
  expect(errors).toEqual([])
})

test('shows the current page when it is opened again', async ({
  page,
  runtime,
}) => {
  const errors = collectErrors(page)
  await openDesigner(page, runtime)
  const node = textNode(runtime, 'text one')
  await insert(page, node)
  const pageFile = PROJECTS[runtime].files[2]
  const dialog = page.locator('.lowcode-code-generator')
  const file = (name: string) =>
    dialog
      .locator('.lowcode-code-generator-files')
      .getByText(name, { exact: true })
  const close = async () => {
    await page.locator('.ant-modal-close').click()
    await expect(dialog).toBeHidden()
  }
  const setText = (text: string) =>
    page.evaluate(
      ({ componentName, prop, text }) => {
        const { children } = window.LowCodeEngine.project.currentDocument.root
        const last = children.get(children.size - 1)
        if (last.componentName !== componentName) throw new Error('Other node')
        last.setPropValue(prop, text)
      },
      {
        componentName: node.componentName,
        prop: Object.keys(node.props)[0],
        text,
      },
    )
  const expectPage = async (text: string, before?: string) => {
    await expect.poll(() => shownCode(page)).toContain(text)
    if (before) expect(await shownCode(page)).not.toContain(before)
  }

  await topButton(page, '出码').click()
  await expectPage('text one')
  await file('package.json').click()
  await expect.poll(() => shownCode(page)).toContain('"dependencies"')
  await file(pageFile).click()
  await expectPage('text one')
  await close()

  // The page was the file shown
  await setText('text two')
  await topButton(page, '出码').click()
  await expect(dialog).toBeVisible()
  await expectPage('text two', 'text one')

  // Another file was
  await file('package.json').click()
  await expect.poll(() => shownCode(page)).toContain('"dependencies"')
  await close()
  await setText('text three')
  await topButton(page, '出码').click()
  await expect(dialog).toBeVisible()
  await expectPage('text three', 'text two')
  await file('package.json').click()
  await file(pageFile).click()
  await expectPage('text three', 'text two')
  // The editor shows its text, not only its model
  const lines = dialog.locator('.view-lines')
  await expect(lines).toContainText(runtime === 'react' ? 'import' : 'template')

  // Nothing of the page before is left in Monaco
  expect(
    await page.evaluate(() =>
      window.monaco.editor
        .getModels()
        .filter((model: { getValue(): string }) =>
          /text (one|two)/.test(model.getValue()),
        ),
    ),
  ).toHaveLength(0)
  expect(errors).toEqual([])
})
