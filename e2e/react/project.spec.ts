import { readFile } from 'node:fs/promises'
import type { Page } from '@playwright/test'
import { expect, test } from '@playwright/test'
import {
  collectErrors,
  dialogButton,
  openReactDesigner as openDesigner,
} from '../designer'

const topButton = (page: Page, text: string) =>
  page.locator('.lc-top-area button', { hasText: text })

function showPanel(page: Page, name: string) {
  return page.evaluate(
    (name) => window.AliLowCodeEngine.skeleton.showPanel(name),
    name,
  )
}

function insert(page: Page, schema: object) {
  return page.evaluate((schema) => {
    const doc = window.AliLowCodeEngine.project.currentDocument
    doc.insertNode(doc.root, schema)
  }, schema)
}

test('switches and adds pages, in the canvas locale', async ({ page }) => {
  const errors = collectErrors(page)
  const frame = await openDesigner(page)
  await expect(page.locator('.lc-top-area .lowcode-plugin-logo')).toBeVisible()
  await showPanel(page, 'pagesPane')
  const pane = page.locator('.lowcode-pages-pane')
  await expect(pane.locator('.lowcode-pages-page')).toHaveText(['/', '/about'])

  await pane.locator('.lowcode-pages-page', { hasText: '/about' }).click()
  await expect(frame.locator('.lce-page:visible')).toContainText('关于')
  await page.locator('.lowcode-canvas-locale').click()
  await page.locator('.ant-select-item-option', { hasText: 'English' }).click()
  await expect(frame.locator('.lce-page:visible')).toContainText('About')

  // The locale select closed the floating panel
  await showPanel(page, 'pagesPane')
  await pane.getByRole('button', { name: '新建页面' }).click()
  await page.locator('.ant-modal input').fill('/contact')
  await dialogButton(page, '确定').click()
  await expect(pane.locator('.lowcode-pages-page')).toHaveText([
    '/',
    '/about',
    '/contact',
  ])
  await insert(page, {
    componentName: 'Typography.Text',
    props: { children: 'Contact us' },
  })
  await expect(frame.locator('.lce-page:visible')).toContainText('Contact us')

  // The preview opens the current page in the canvas locale, with links
  const [preview] = await Promise.all([
    page.waitForEvent('popup'),
    topButton(page, '预览').click(),
  ])
  await expect(preview.locator('#lce-container')).toContainText('Contact us')
  await preview.getByRole('link', { name: '/about' }).click()
  await expect(preview.locator('#lce-container')).toContainText('About')
  await preview.getByRole('link', { name: '中文' }).click()
  await expect(preview.locator('#lce-container')).toContainText('关于')
  expect(errors).toEqual([])
})

test('uses a low-code component on a page', async ({ page }) => {
  const frame = await openDesigner(page)
  await showPanel(page, 'pagesPane')
  const pane = page.locator('.lowcode-pages-pane')
  await pane.getByRole('button', { name: '新建组件' }).click()
  await page.locator('.ant-modal input').fill('UserCard')
  await dialogButton(page, '确定').click()
  await expect(pane.locator('.lowcode-pages-component')).toHaveText([
    'UserCard',
  ])
  await insert(page, {
    componentName: 'Typography.Text',
    props: { children: 'Card body' },
  })

  await pane.locator('.lowcode-pages-page', { hasText: /^\/$/ }).click()
  await expect
    .poll(() =>
      page.evaluate(() =>
        window.AliLowCodeEngine.material
          .getAssets()
          .components.some(
            (c: { componentName: string }) => c.componentName === 'UserCard',
          ),
      ),
    )
    .toBe(true)
  await insert(page, { componentName: 'UserCard' })
  await expect(frame.locator('.lce-page:visible')).toContainText('Card body')

  const [preview] = await Promise.all([
    page.waitForEvent('popup'),
    topButton(page, '预览').click(),
  ])
  await expect(preview.locator('#lce-container')).toContainText('Card body')
})

test('inserts a saved block', async ({ page }) => {
  await page.addInitScript(() =>
    localStorage.setItem(
      'blocks:react',
      JSON.stringify([
        {
          id: 'block_e2e',
          name: 'Greeting',
          createdAt: 0,
          schema: {
            componentName: 'Typography.Text',
            props: { children: 'From a block' },
          },
        },
      ]),
    ),
  )
  const frame = await openDesigner(page)
  await showPanel(page, 'blocksPane')
  await page.locator('.lowcode-blocks-item', { hasText: 'Greeting' }).click()
  await expect(frame.locator('.lce-page:visible')).toContainText('From a block')
})

const MATERIAL = 'https://materials.example.test/demo/assets.json'

test('adds a material by its assets.json and keeps it', async ({ page }) => {
  await page.context().route(MATERIAL, (route) =>
    route.fulfill({
      json: {
        version: '1.0.0',
        packages: [
          {
            package: '@demo/hello',
            version: '1.0.0',
            library: 'DemoHello',
            urls: ['./index.js'],
          },
        ],
        components: [
          {
            componentName: 'DemoHello',
            title: 'Hello',
            npm: {
              package: '@demo/hello',
              version: '1.0.0',
              exportName: 'DemoHello',
              destructuring: true,
            },
            props: [{ name: 'name', title: 'name', setter: 'StringSetter' }],
            snippets: [
              { title: 'Hello', schema: { componentName: 'DemoHello' } },
            ],
          },
        ],
      },
    }),
  )
  await page
    .context()
    .route('https://materials.example.test/demo/index.js', (route) =>
      route.fulfill({
        contentType: 'text/javascript',
        body: `window.DemoHello = { DemoHello: function (props) {
          return window.React.createElement('span', { className: 'demo-hello' }, 'Hello ' + props.name)
        } }`,
      }),
    )
  let frame = await openDesigner(page)
  await showPanel(page, 'materialsPane')
  const pane = page.locator('.lowcode-materials-pane')
  await pane.locator('input').fill(MATERIAL)
  await pane.getByRole('button', { name: '添加物料' }).click()
  await expect(pane).toContainText(MATERIAL)
  await insert(page, { componentName: 'DemoHello', props: { name: 'World' } })
  await expect(frame.locator('.demo-hello')).toHaveText('Hello World')

  await topButton(page, '保存到本地').click()
  await page.reload()
  frame = await openDesigner(page)
  await expect(frame.locator('.demo-hello')).toHaveText('Hello World')
  const [preview] = await Promise.all([
    page.waitForEvent('popup'),
    topButton(page, '预览').click(),
  ])
  await expect(preview.locator('.demo-hello')).toHaveText('Hello World')
})

test('exports a project and imports it into an empty designer', async ({
  browser,
}) => {
  const design = await browser.newPage()
  const frame = await openDesigner(design)
  await insert(design, {
    componentName: 'Typography.Text',
    props: { children: 'Exported text' },
  })
  await expect(frame.locator('.lce-page:visible')).toContainText(
    'Exported text',
  )
  const [download] = await Promise.all([
    design.waitForEvent('download'),
    topButton(design, '导出').click(),
  ])
  const file = test.info().outputPath('project.json')
  await download.saveAs(file)
  expect(JSON.parse(await readFile(file, 'utf8'))).toMatchObject({
    format: 'lowcode-engine-project',
    runtime: 'react',
  })
  await design.close()

  const context = await browser.newContext()
  const page = await context.newPage()
  await openDesigner(page)
  const [chooser] = await Promise.all([
    page.waitForEvent('filechooser'),
    topButton(page, '导入').click(),
  ])
  await chooser.setFiles(file)
  await Promise.all([
    page.waitForEvent('load'),
    dialogButton(page, '确定').click(),
  ])
  const imported = await openDesigner(page)
  await expect(imported.locator('.lce-page')).toContainText('Exported text')
  await context.close()
})
