import { readFile, writeFile } from 'node:fs/promises'
import type { Page } from '@playwright/test'
import type { Runtime } from './designer'
import {
  clearPage,
  dialogButton,
  expect,
  insert,
  isVue,
  openDesigner,
  showPanel,
  test,
  topButton,
} from './designer'

const MATERIAL = 'https://materials.example.test/nulls/assets.json'

/** Shows the props it gets: `none` is `default` unless it has a value. */
const COMPONENT = {
  vue: `window.DemoNulls = { DemoNulls: {
    name: 'DemoNulls',
    props: {
      options: null,
      none: { type: null, default: 'default' },
      count: { type: null, default: 'no count' },
      text: { type: null, default: 'no text' },
    },
    render(h) {
      const create = typeof h === 'function' ? h : window.Vue.h
      const { options, none, count, text } = this
      return create('pre', { class: 'demo-nulls' },
        JSON.stringify([options, none, count, text]))
    },
  } }`,
  react: `window.DemoNulls = { DemoNulls: function (props) {
    const { options, none = 'default', count = 'no count', text = 'no text' } = props
    return window.React.createElement('pre', { className: 'demo-nulls' },
      JSON.stringify([options, none, count, text]))
  } }`,
}

const field = (name: string, setter: string) => ({ name, title: name, setter })

/** Serves the component to every page of the context, and adds it. */
async function addMaterial(page: Page, runtime: Runtime) {
  const context = page.context()
  await context.route(MATERIAL, (route) =>
    route.fulfill({
      json: {
        version: '1.0.0',
        packages: [
          {
            package: '@demo/nulls',
            version: '1.0.0',
            library: 'DemoNulls',
            urls: ['./index.js'],
          },
        ],
        components: [
          {
            componentName: 'DemoNulls',
            title: 'Nulls',
            group: 'Demo',
            npm: {
              package: '@demo/nulls',
              version: '1.0.0',
              exportName: 'DemoNulls',
              destructuring: true,
            },
            configure: {
              props: [
                field('count', 'NumberSetter'),
                field('text', 'StringSetter'),
                field('options', 'JsonSetter'),
              ],
            },
          },
        ],
      },
    }),
  )
  await context.route(
    'https://materials.example.test/nulls/index.js',
    (route) =>
      route.fulfill({
        contentType: 'text/javascript',
        body: COMPONENT[isVue(runtime) ? 'vue' : 'react'],
      }),
  )
  await showPanel(page, 'materialsPane')
  const pane = page.locator('.lowcode-materials-pane')
  await pane.locator('input').fill(MATERIAL)
  await pane.getByRole('button', { name: '添加物料' }).click()
  await expect(pane).toContainText(MATERIAL)
}

const OPTIONS = [
  { label: 'None', value: null },
  { label: 'One', value: 1, more: { none: null, list: [null] } },
  null,
]
const PROPS = { options: OPTIONS, none: null, count: 5, text: 'first' }

/** The node in `tree`. */
function find(tree: any): any {
  if (tree?.componentName === 'DemoNulls') return tree
  for (const child of Array.isArray(tree) ? tree : (tree?.children ?? [])) {
    const found = find(child)
    if (found) return found
  }
}

/** The props of the node, as the page exports them. */
async function exportedProps(page: Page) {
  const json = await page.evaluate(() =>
    JSON.stringify(window.LowCodeEngine.project.exportSchema('save')),
  )
  return find(JSON.parse(json).componentsTree)?.props
}

async function exportFile(page: Page) {
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    topButton(page, '导出').click(),
  ])
  const file = test.info().outputPath('project.json')
  await download.saveAs(file)
  return { file, project: JSON.parse(await readFile(file, 'utf8')) }
}

const setting = (page: Page, name: string) =>
  page
    .locator('.lc-settings-main .lc-field', {
      has: page.locator('.lc-field-title', { hasText: name }),
    })
    .locator('input')
    .first()

const select = (page: Page) =>
  page.evaluate(() => {
    const doc = window.LowCodeEngine.project.currentDocument
    doc.nodesMap.forEach((node: any) => {
      if (node.componentName === 'DemoNulls') node.select()
    })
  })

const history = (page: Page, step: 'back' | 'forward') =>
  page.evaluate(
    (step) => window.LowCodeEngine.project.currentDocument.history[step](),
    step,
  )

const shown = (props: Partial<typeof PROPS>) =>
  JSON.stringify([
    props.options,
    props.none,
    props.count ?? 'no count',
    props.text ?? 'no text',
  ])

test('keeps the nulls of a page, and removes what is cleared', async ({
  page,
  runtime,
}) => {
  await openDesigner(page, runtime)
  await addMaterial(page, runtime)
  await clearPage(page)
  await insert(page, { componentName: 'DemoNulls', props: {} })

  // Import
  const { file, project } = await exportFile(page)
  find(project.schema.componentsTree).props = PROPS
  await writeFile(file, JSON.stringify(project))
  const [chooser] = await Promise.all([
    page.waitForEvent('filechooser'),
    topButton(page, '导入').click(),
  ])
  await chooser.setFiles(file)
  await Promise.all([
    page.waitForEvent('load'),
    dialogButton(page, '确定').click(),
  ])
  let frame = await openDesigner(page, runtime)
  await expect(frame.locator('.demo-nulls')).toHaveText(shown(PROPS))
  expect(await exportedProps(page)).toEqual(PROPS)

  // Edit another prop, undo, redo
  const edited = { ...PROPS, text: 'second' }
  await select(page)
  // An edit in the second after another change is undone with it
  await page.waitForTimeout(1500)
  await setting(page, 'text').fill('second')
  await expect.poll(() => exportedProps(page)).toEqual(edited)
  await expect(frame.locator('.demo-nulls')).toHaveText(shown(edited))
  await history(page, 'back')
  await expect.poll(() => exportedProps(page)).toEqual(PROPS)
  await expect(frame.locator('.demo-nulls')).toHaveText(shown(PROPS))
  await history(page, 'forward')
  await expect.poll(() => exportedProps(page)).toEqual(edited)

  // Save and reload
  await topButton(page, '保存到本地').click()
  await page.reload()
  frame = await openDesigner(page, runtime)
  await expect(frame.locator('.demo-nulls')).toHaveText(shown(edited))
  expect(await exportedProps(page)).toEqual(edited)

  // Export
  const exported = await exportFile(page)
  expect(find(exported.project.schema.componentsTree).props).toEqual(edited)

  // Preview
  const [preview] = await Promise.all([
    page.waitForEvent('popup'),
    topButton(page, '预览').click(),
  ])
  await expect(preview.locator('.demo-nulls')).toHaveText(shown(edited))
  await preview.close()

  // Generated code
  await topButton(page, '出码').click()
  await page
    .locator('.lowcode-code-generator-files li', {
      hasText: 'src/pages/index.',
    })
    .click()
  await expect
    .poll(() =>
      page.evaluate(() =>
        window.monaco?.editor
          .getModels()
          .map((model: any) => model.getValue())
          .join('\n'),
      ),
    )
    .toMatch(/value:\s*null/)
  await page.keyboard.press('Escape')
  await expect(page.locator('.ant-modal:visible')).toHaveCount(0)

  // Cleared, a setting leaves the page; the nulls stay
  await select(page)
  await setting(page, 'count').fill('')
  await setting(page, 'text').fill('')
  const cleared = { options: OPTIONS, none: null }
  await expect.poll(() => exportedProps(page)).toEqual(cleared)
  await expect(frame.locator('.demo-nulls')).toHaveText(shown(cleared))
  // and can be set again to what it was
  await setting(page, 'count').fill('5')
  await setting(page, 'text').fill('second')
  await expect.poll(() => exportedProps(page)).toEqual(edited)
  await expect(frame.locator('.demo-nulls')).toHaveText(shown(edited))
})
