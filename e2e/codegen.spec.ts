import type { Runtime } from './designer'
import {
  collectErrors,
  dialogButton,
  expect,
  insert,
  openDesigner,
  test,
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
  // What the app run by e2e/react-codegen-app.sh shows besides the sample
  if (process.env.CODEGEN_ZIP) {
    const icon = { componentName: 'Icon', props: { type: 'SearchOutlined' } }
    await insert(page, icon)
    await insert(page, {
      componentName: 'Button',
      props: { icon: { type: 'JSSlot', value: [icon] } },
      children: 'Button with an icon',
    })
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
  // e2e/react-codegen-app.sh builds and runs the downloaded project
  if (process.env.CODEGEN_ZIP) await download.saveAs(process.env.CODEGEN_ZIP)
  expect(errors).toEqual([])
})
