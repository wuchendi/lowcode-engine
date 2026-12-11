import { readFile, writeFile } from 'node:fs/promises'
import type { Page } from '@playwright/test'
import type { Runtime } from './designer'
import {
  clearPage,
  collectErrors,
  dialogButton,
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

const MARK = 'Exported button'

test('exports a project and imports it into an empty designer', async ({
  browser,
  runtime,
}) => {
  // Design: a page with one component, exported
  const design = await browser.newPage()
  const frame = await openDesigner(design, runtime)
  await clearPage(design)
  await insert(design, textNode(runtime, MARK))
  await expect(frame.locator(pageSelector(runtime))).toContainText(MARK)
  const [download] = await Promise.all([
    design.waitForEvent('download'),
    topButton(design, '导出').click(),
  ])
  const file = test.info().outputPath('project.json')
  await download.saveAs(file)
  const exported = JSON.parse(await readFile(file, 'utf8'))
  expect(exported).toMatchObject({
    format: 'lowcode-engine-project',
    runtime,
  })
  await design.close()

  // Import into another browser context (its own localStorage)
  const context = await browser.newContext()
  const page = await context.newPage()
  await openDesigner(page, runtime)
  const [chooser] = await Promise.all([
    page.waitForEvent('filechooser'),
    topButton(page, '导入').click(),
  ])
  await chooser.setFiles(file)
  await Promise.all([
    page.waitForEvent('load'),
    dialogButton(page, '确定').click(),
  ])
  const imported = await openDesigner(page, runtime)
  await expect(imported.locator(pageSelector(runtime))).toContainText(MARK)
  await context.close()
})

test('keeps the utils and constants of an imported project', async ({
  browser,
  runtime,
}) => {
  // A page showing a util applied to a constant, exported
  const design = await browser.newPage()
  await openDesigner(design, runtime)
  await clearPage(design)
  const text = {
    type: 'JSExpression',
    value: 'this.utils.shout(this.constants.WORD)',
  }
  await insert(
    design,
    isVue(runtime)
      ? { componentName: 'VanButton', props: { text } }
      : { componentName: 'Typography.Text', props: { children: text } },
  )
  const [download] = await Promise.all([
    design.waitForEvent('download'),
    topButton(design, '导出').click(),
  ])
  const file = test.info().outputPath('project.json')
  await download.saveAs(file)
  await design.close()

  // The project file gets a util and a constant
  const project = JSON.parse(await readFile(file, 'utf8'))
  const fields = {
    utils: [
      {
        name: 'shout',
        type: 'function',
        content: { type: 'JSFunction', value: "(v) => v + '!'" },
      },
    ],
    constants: { WORD: 'Kept' },
  }
  Object.assign(project.schema, fields)
  await writeFile(file, JSON.stringify(project))

  const context = await browser.newContext()
  const page = await context.newPage()
  await openDesigner(page, runtime)
  const [chooser] = await Promise.all([
    page.waitForEvent('filechooser'),
    topButton(page, '导入').click(),
  ])
  await chooser.setFiles(file)
  await Promise.all([
    page.waitForEvent('load'),
    dialogButton(page, '确定').click(),
  ])
  const frame = await openDesigner(page, runtime)
  await expect(frame.locator(pageSelector(runtime))).toContainText('Kept!')

  // The preview saves the project first
  const [preview] = await Promise.all([
    page.waitForEvent('popup'),
    topButton(page, '预览').click(),
  ])
  await expect(preview.locator('#lce-container, body').first()).toContainText(
    'Kept!',
  )
  await preview.close()

  const [again] = await Promise.all([
    page.waitForEvent('download'),
    topButton(page, '导出').click(),
  ])
  const exported = JSON.parse(await readFile(await again.path(), 'utf8'))
  expect(exported.schema).toMatchObject(fields)
  await context.close()
})

test('refuses a project of the other Vue version', { tag: '@vue3' }, async ({
  page,
}) => {
  await openDesigner(page, 'vue2')
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    topButton(page, '导出').click(),
  ])
  await openDesigner(page, 'vue3')
  const [chooser] = await Promise.all([
    page.waitForEvent('filechooser'),
    topButton(page, '导入').click(),
  ])
  await chooser.setFiles(await download.path())
  await expect(page.getByText('这是 Vue 2.7 的项目')).toBeVisible()
})

test('previews the current page', async ({ page, runtime }) => {
  const frame = await openDesigner(page, runtime)
  await clearPage(page)
  await insert(page, textNode(runtime, MARK))
  await expect(frame.locator(pageSelector(runtime))).toContainText(MARK)
  const [preview] = await Promise.all([
    page.waitForEvent('popup'),
    topButton(page, '预览').click(),
  ])
  await expect(preview.locator('body')).toContainText(MARK)
})

test("runs the sample page's code in the preview", async ({
  page,
  runtime,
}) => {
  await openDesigner(page, runtime)
  const [preview] = await Promise.all([
    page.waitForEvent('popup'),
    topButton(page, '预览').click(),
  ])
  // Vue 2 mounts in place of the container: the page's body
  const content = preview.locator('body')
  await expect(content).toContainText('按钮已点击 0 次')
  await preview.getByRole('button', { name: '点我 +1' }).click()
  await preview.getByRole('button', { name: '点我 +1' }).click()
  await expect(content).toContainText('按钮已点击 2 次')
  await preview.getByRole('button', { name: /重\s?置/ }).click()
  await expect(content).toContainText('按钮已点击 0 次')
})

const MATERIAL = 'https://materials.example.test/demo/assets.json'

/** The component of the material: a Vue component (2 and 3) or a React one. */
const MATERIAL_CODE = {
  vue: `window.DemoHello = { DemoHello: {
    name: 'DemoHello',
    props: ['name'],
    render(h) {
      const create = typeof h === 'function' ? h : window.Vue.h
      return create('span', { class: 'demo-hello' }, 'Hello ' + this.name)
    },
  } }`,
  react: `window.DemoHello = { DemoHello: function (props) {
    return window.React.createElement('span', { className: 'demo-hello' }, 'Hello ' + props.name)
  } }`,
}

/**
 * A third-party material: one component greeting `name`. Served to every
 * page of the context (the preview opens in a popup).
 */
async function serveMaterial(page: Page, runtime: Runtime) {
  const context = page.context()
  await context.route(MATERIAL, (route) =>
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
            group: 'Demo',
            npm: {
              package: '@demo/hello',
              version: '1.0.0',
              exportName: 'DemoHello',
              destructuring: true,
            },
            props: [{ name: 'name', title: 'name', setter: 'StringSetter' }],
            snippets: [
              {
                title: 'Hello',
                schema: {
                  componentName: 'DemoHello',
                  props: { name: 'World' },
                },
              },
            ],
          },
        ],
      },
    }),
  )
  await context.route('https://materials.example.test/demo/index.js', (route) =>
    route.fulfill({
      contentType: 'text/javascript',
      body: MATERIAL_CODE[isVue(runtime) ? 'vue' : 'react'],
    }),
  )
}

test('adds a material by its assets.json and keeps it', async ({
  page,
  runtime,
}) => {
  await serveMaterial(page, runtime)
  let frame = await openDesigner(page, runtime)
  await clearPage(page)
  await showPanel(page, 'materialsPane')
  const pane = page.locator('.lowcode-materials-pane')
  await pane.locator('input').fill(MATERIAL)
  await pane.getByRole('button', { name: '添加物料' }).click()
  await expect(pane).toContainText(MATERIAL)

  await insert(page, { componentName: 'DemoHello', props: { name: 'World' } })
  await expect(frame.locator('.demo-hello')).toHaveText('Hello World')

  // Saved with the project: loaded again before the page renders
  await topButton(page, '保存到本地').click()
  await page.reload()
  frame = await openDesigner(page, runtime)
  await expect(frame.locator('.demo-hello')).toHaveText('Hello World')

  const [preview] = await Promise.all([
    page.waitForEvent('popup'),
    topButton(page, '预览').click(),
  ])
  await expect(preview.locator('.demo-hello')).toHaveText('Hello World')
})

/** A material of the repository per runtime, built by the material builder. */
const BUILT_MATERIAL = {
  vue2: { name: 'element-ui', button: 'ElButton' },
  vue3: { name: 'element-plus', button: 'ElButton' },
  react: { name: 'antd', button: 'Button' },
} as const

test('adds a built material by its relative assets.json', async ({
  page,
  runtime,
  baseURL,
}) => {
  const { name, button } = BUILT_MATERIAL[runtime]
  const dir = new URL(`/materials/${name}/`, baseURL).href
  const assetsUrl = `${dir}assets.json`
  // The designer preloads the material from the same files: serve them empty
  // until it is added, so only the added assets.json can load it.
  let blocked = true
  await page
    .context()
    .route(
      new RegExp(`/materials/${name}/(index\\.(js|css)|meta\\.js)$`),
      (route) => (blocked ? route.fulfill({ body: '' }) : route.continue()),
    )
  const frame = await openDesigner(page, runtime)
  await clearPage(page)
  const library = await page.evaluate(
    async (url) => (await (await fetch(url)).json()).packages.at(-1).library,
    assetsUrl,
  )
  expect(await frame.evaluate((library) => library in window, library)).toBe(
    false,
  )

  blocked = false
  await showPanel(page, 'materialsPane')
  const pane = page.locator('.lowcode-materials-pane')
  await pane.locator('input').fill(assetsUrl)
  const [assets, script] = await Promise.all([
    page.waitForResponse(assetsUrl),
    page.waitForRequest(`${dir}index.js`),
    pane.getByRole('button', { name: '添加物料' }).click(),
  ])
  // The builder's default: URLs relative to the assets.json
  expect(await assets.text()).not.toContain('http')
  expect(script.url()).toBe(`${dir}index.js`)
  await expect(pane).toContainText(assetsUrl)

  await insert(page, { componentName: button, children: 'Built material' })
  await expect(
    frame.locator('button', { hasText: 'Built material' }),
  ).toBeVisible()
})

test.describe('React project', { tag: '@react' }, () => {
  test('switches and adds pages, in the canvas locale', async ({
    page,
    runtime,
  }) => {
    const errors = collectErrors(page)
    const frame = await openDesigner(page, runtime)
    await expect(
      page.locator('.lc-top-area .lowcode-plugin-logo'),
    ).toBeVisible()
    await showPanel(page, 'pagesPane')
    const pane = page.locator('.lowcode-pages-pane')
    await expect(pane.locator('.lowcode-pages-page')).toHaveText([
      '/',
      '/about',
    ])

    await pane.locator('.lowcode-pages-page', { hasText: '/about' }).click()
    await expect(frame.locator('.lce-page:visible')).toContainText('关于')
    await page.locator('.lowcode-canvas-locale').click()
    await page
      .locator('.ant-select-item-option', { hasText: 'English' })
      .click()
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

  test('uses a low-code component on a page', async ({ page, runtime }) => {
    const frame = await openDesigner(page, runtime)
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
          window.LowCodeEngine.material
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

  test('inserts a saved block', async ({ page, runtime }) => {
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
    const frame = await openDesigner(page, runtime)
    await showPanel(page, 'blocksPane')
    await page.locator('.lowcode-blocks-item', { hasText: 'Greeting' }).click()
    await expect(frame.locator('.lce-page:visible')).toContainText(
      'From a block',
    )
  })
})
