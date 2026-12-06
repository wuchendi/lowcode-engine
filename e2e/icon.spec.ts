import type { Page } from '@playwright/test'
import {
  clearPage,
  collectErrors,
  collectExternalRequests,
  expect,
  insert,
  openDesigner,
  pageSelector,
  showPanel,
  test,
  topButton,
} from './designer'

/** The icon component of the Ant Design materials and the icon library. */
const MATERIALS = [
  {
    tag: '@react',
    button: 'Button',
    icon: 'Icon',
    library: '@ant-design/icons',
    file: 'src/pages/index.jsx',
  },
  {
    tag: '@vue3',
    button: 'AButton',
    icon: 'AIcon',
    library: '@ant-design/icons-vue',
    file: 'src/pages/index.vue',
  },
]

/** A file of the code generator dialog, from its editor. */
async function generatedFile(page: Page, path: string) {
  await page
    .locator('.lowcode-code-generator-files li', { hasText: path })
    .click()
  const read = () =>
    page.evaluate(
      (path) =>
        window.monaco?.editor
          .getModels()
          .find((model: any) => model.uri.path.endsWith(path))
          ?.getValue() as string | undefined,
      path,
    )
  await expect.poll(read).toBeTruthy()
  return (await read()) as string
}

for (const { tag, button, icon, library, file } of MATERIALS) {
  test.describe(`icons of ${library}`, { tag }, () => {
    test('renders icons and generates their imports', async ({
      page,
      runtime,
      baseURL,
    }) => {
      const errors = collectErrors(page)
      const external = collectExternalRequests(page, baseURL)
      const frame = await openDesigner(page, runtime)
      await clearPage(page)
      await insert(page, {
        componentName: button,
        props: {
          icon: {
            type: 'JSSlot',
            value: [{ componentName: icon, props: { type: 'SearchOutlined' } }],
          },
        },
      })
      await insert(page, {
        componentName: icon,
        props: { type: 'HeartTwoTone' },
      })
      const search = 'button .anticon-search svg path'
      const heart = '.anticon-heart svg path'
      const canvas = frame.locator(pageSelector(runtime))
      await expect(canvas.locator(search)).toHaveCount(1)
      await expect(canvas.locator('.anticon-search svg')).toBeVisible()
      await expect(canvas.locator(heart).first()).toBeVisible()

      // The icon of a type edited in the designer
      await page.evaluate(() =>
        window.LowCodeEngine.project.currentDocument.root.children
          .get(1)
          .setPropValue('type', 'StarFilled'),
      )
      await expect(canvas.locator('.anticon-star svg')).toBeVisible()
      await expect(canvas.locator(heart)).toHaveCount(0)

      const [preview] = await Promise.all([
        page.waitForEvent('popup'),
        topButton(page, '预览').click(),
      ])
      await expect(preview.locator('button .anticon-search svg')).toBeVisible()
      await expect(preview.locator('.anticon-star svg')).toBeVisible()
      await preview.close()

      await topButton(page, '出码').click()
      const code = await generatedFile(page, file)
      expect(code.replace(/"/g, "'")).toContain(
        `import { SearchOutlined, StarFilled } from '${library}'`,
      )
      expect(code).toContain('<SearchOutlined />')
      expect(code).toContain('<StarFilled />')
      expect(
        JSON.parse(await generatedFile(page, 'package.json')).dependencies,
      ).toHaveProperty([library])
      await expect(
        page.locator('.lowcode-code-generator .ant-alert'),
      ).toHaveCount(0)
      expect(errors).toEqual([])
      expect([...external]).toEqual([])
    })

    test('is dragged from the components pane', async ({ page, runtime }) => {
      const errors = collectErrors(page)
      const frame = await openDesigner(page, runtime)
      await clearPage(page)
      await showPanel(page, 'componentsPane')
      const pane = page.locator('.lowcode-component-panel')
      await pane.getByRole('tab', { name: 'Ant Design 组件' }).click()
      const snippet = pane
        .getByRole('tabpanel')
        .locator('.snippet', { has: page.getByText('图标', { exact: true }) })
      await expect(snippet).toHaveCount(1)
      await snippet.scrollIntoViewIfNeeded()
      const from = await snippet.boundingBox()
      const to = await page
        .locator('iframe.lc-simulator-content-frame')
        .boundingBox()
      if (!from || !to) throw new Error('Nothing to drag')
      await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2)
      await page.mouse.down()
      // Right of the pane, which covers the canvas
      await page.mouse.move(to.x + to.width - 60, to.y + 60, { steps: 20 })
      await page.mouse.move(to.x + to.width - 60, to.y + 40, { steps: 5 })
      await page.mouse.up()
      await expect(
        frame.locator(`${pageSelector(runtime)} .anticon-smile svg`),
      ).toBeVisible()
      expect(
        await page.evaluate(
          () =>
            window.LowCodeEngine.project.currentDocument.root.children.get(0)
              .componentName,
        ),
      ).toBe(icon)
      expect(errors).toEqual([])
    })
  })
}
