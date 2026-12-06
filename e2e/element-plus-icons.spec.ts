import type { Frame, Locator, Page } from '@playwright/test'
import {
  clearPage,
  collectErrors,
  collectExternalRequests,
  dialogButton,
  drag,
  expect,
  insert,
  nodesOf,
  openDesigner,
  showPanel,
  test,
  topButton,
} from './designer'

type Json = Record<string, any>

/** An icon, as the setter writes it. */
const icon = (name: string) => ({
  componentName: 'ElIcon',
  children: [{ componentName: 'ElSvgIcon', props: { name } }],
})
const slot = (...value: Json[]) => ({ type: 'JSSlot', value })

/** Inserts a node at the end of the page. */
const insertNode = (page: Page, schema: Json): Promise<string> =>
  page.evaluate((schema) => {
    const doc = window.LowCodeEngine.project.currentDocument
    return doc.insertNode(doc.root, schema).id
  }, schema)

/** Selects a node and finds the field of one of its props. */
async function select(page: Page, id: string, prop: string) {
  const title = await page.evaluate(
    ({ id, prop }) => {
      const { project, material } = window.LowCodeEngine
      const node = project.currentDocument.getNodeById(id)
      node.select()
      return material
        .getAssets()
        .components.find((c: any) => c.componentName === node.componentName)
        .configure.props.find((p: any) => p.name === prop).title.label[
        'zh-CN'
      ] as string
    },
    { id, prop },
  )
  const field = page
    .locator('.lc-settings-main .lc-field', {
      // long titles are cut off
      has: page
        .locator('.lc-field-title')
        .getByText(new RegExp(`^(${title}|${title.slice(0, 5)}\\.\\.\\.)$`)),
    })
    .first()
  await expect(field).toBeVisible()
  return field
}

/** A prop of a node, as saved in the project schema. */
const propOf = (page: Page, id: string, prop: string): Promise<any> =>
  page.evaluate(
    ({ id, prop }) =>
      window.LowCodeEngine.project.currentDocument
        .getNodeById(id)
        .exportSchema('save').props?.[prop],
    { id, prop },
  )

/** Finds an icon in the list of a field, in any case, and picks it. */
async function pick(field: Locator, name: string) {
  const list = field.page().locator('.lowcode-icon-setter-popup:visible')
  const input = field.locator('.lc-icon-setter input')
  await input.click()
  await expect(list.locator('li').nth(250)).toBeAttached()
  await list.locator('input').fill(name.toLowerCase())
  const found = list.locator(`li[title="${name}"]`)
  await expect(found.locator('svg path').first()).toBeVisible()
  await found.click()
  await expect(input).toHaveValue(name)
  await expect(field.locator('.ant-input-prefix svg')).toBeVisible()
  // away from the list, which closes
  await input.click()
  await expect(list).toHaveCount(0)
}

/** The drawing of an icon, from the library in the canvas. */
const drawing = (frame: Frame, name: string) =>
  frame.evaluate(async (name) => {
    const { Vue, ...globals } = window as any
    const { ElSvgIcon } = Object.values<any>(globals).find(
      (g) => g?.ElSvgIcon,
    ) ?? { ElSvgIcon: undefined }
    const root = document.createElement('div')
    const app = Vue.createApp({ render: () => Vue.h(ElSvgIcon, { name }) })
    app.mount(root)
    const d = root.querySelector('path')?.getAttribute('d') as string
    app.unmount()
    return d
  }, name)

/** Expects one svg, with this drawing, as large as the text of the icon. */
async function expectIcon(scope: Locator, d: string) {
  const svg = scope.locator('.el-icon svg')
  await expect(svg).toHaveCount(1)
  await expect(svg).toBeVisible()
  await expect(svg.locator('path').first()).toHaveAttribute('d', d)
  const box = await svg.evaluate((element) => {
    const { width, height } = element.getBoundingClientRect()
    const size = Number.parseFloat(getComputedStyle(element).fontSize)
    return { width: width / size, height: height / size, size }
  })
  expect(box.width).toBeCloseTo(1, 1)
  expect(box.height).toBeCloseTo(1, 1)
  expect(box.size).toBeGreaterThanOrEqual(12)
  expect(box.size).toBeLessThanOrEqual(24)
}

async function preview(page: Page, check: (preview: Page) => Promise<void>) {
  const popup = page.waitForEvent('popup')
  await topButton(page, '预览').click()
  const opened = await popup
  const errors = collectErrors(opened)
  await check(opened)
  expect(errors).toEqual([])
  await opened.close()
}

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

/** The icons the generated page imports, and the tags it gives them. */
function importedIcons(code: string) {
  const imports = [
    ...code.matchAll(
      /import\s*\{([^}]*)\}\s*from\s*['"]@element-plus\/icons-vue['"]/g,
    ),
  ]
  expect(imports).toHaveLength(1)
  return Object.fromEntries(
    imports[0][1]
      .split(',')
      .map((name) => name.trim())
      .filter(Boolean)
      // `Menu as LcMenu`: the names of HTML and SVG elements are no tags
      .map((name) => [name.split(' as ')[0], name.split(' as ').at(-1)]),
  )
}

const menu = (name: string) => ({
  componentName: 'ElMenu',
  props: { mode: 'vertical' },
  children: [
    {
      componentName: 'ElMenuItem',
      props: { index: '1' },
      children: [icon(name), { componentName: 'span', children: 'Item' }],
    },
  ],
})

test.describe('Element Plus icons', { tag: '@vue3' }, () => {
  test('picks, shows, generates and clears icons', async ({
    page,
    runtime,
    baseURL,
  }) => {
    const errors = collectErrors(page)
    const external = collectExternalRequests(page, baseURL)
    const frame = await openDesigner(page, runtime)
    await clearPage(page)
    const button = await insertNode(page, {
      componentName: 'ElButton',
      children: 'Find',
    })
    const input = await insertNode(page, { componentName: 'ElInput' })
    await insertNode(page, menu('Plus'))
    const [{ id: svg }] = await nodesOf(page, 'ElSvgIcon')

    const picks = [
      { id: button, prop: 'icon', name: 'Search', at: '.el-button' },
      { id: input, prop: 'prefix', name: 'Filter', at: '.el-input' },
      { id: svg, prop: 'name', name: 'Menu', at: '.el-menu-item' },
    ]
    const shown: { at: string; d: string }[] = []
    for (const { id, prop, name, at } of picks) {
      await pick(await select(page, id, prop), name)
      if (id === svg) expect(await propOf(page, id, prop)).toBe(name)
      else expect(await propOf(page, id, prop)).toMatchObject(slot(icon(name)))
      const d = await drawing(frame, name)
      expect(d).toBeTruthy()
      shown.push({ at, d })
    }
    // all different
    expect(new Set(shown.map(({ d }) => d)).size).toBe(3)
    for (const { at, d } of shown)
      await expectIcon(frame.locator(`.lc-page ${at}`), d)

    await preview(page, async (preview) => {
      for (const { at, d } of shown) await expectIcon(preview.locator(at), d)
    })

    await topButton(page, '出码').click()
    const code = await generatedFile(page, 'src/pages/index.vue')
    expect(Object.keys(importedIcons(code)).sort()).toEqual([
      'Filter',
      'Menu',
      'Search',
    ])
    expect(
      JSON.parse(await generatedFile(page, 'package.json')).dependencies,
    ).toHaveProperty(['@element-plus/icons-vue'])
    await expect(
      page.locator('.lowcode-code-generator .ant-alert'),
    ).toHaveCount(0)
    await page.locator('.ant-modal-close').click()
    await expect(page.locator('.lowcode-code-generator')).toBeHidden()

    for (const { id, prop, at } of picks) {
      const field = await select(page, id, prop)
      await field.locator('.lc-icon-setter-clear').click()
      await expect(frame.locator(`.lc-page ${at} svg`)).toHaveCount(0)
      expect((await propOf(page, id, prop)) || undefined).toBeUndefined()
    }
    await expect(frame.locator('.lc-page .el-button')).toHaveText('Find')
    expect(errors).toEqual([])
    expect([...external]).toEqual([])
  })

  test('keeps the values set before', async ({ page, runtime }) => {
    const errors = collectErrors(page)
    const frame = await openDesigner(page, runtime)
    await clearPage(page)

    await test.step('a text', async () => {
      // the name of a tag, which the button renders
      const id = await insertNode(page, {
        componentName: 'ElButton',
        props: { icon: 'em' },
        children: 'Text',
      })
      const field = await select(page, id, 'icon')
      const input = field.locator('input.ant-input')
      await expect(input).toHaveValue('em')
      await expect(field.locator('.lc-icon-setter')).toHaveCount(0)
      expect(await propOf(page, id, 'icon')).toBe('em')
      await input.fill('strong')
      await expect.poll(() => propOf(page, id, 'icon')).toBe('strong')
      await expect(frame.locator('.el-button .el-icon strong')).toHaveCount(1)
    })

    await test.step('other content of a slot', async () => {
      await clearPage(page)
      const content = slot({
        componentName: 'ElTag',
        props: {},
        children: 'Custom',
      })
      const id = await insertNode(page, {
        componentName: 'ElInput',
        props: { prefix: content },
      })
      const field = await select(page, id, 'prefix')
      await expect(field.locator('.lc-setter-slot')).toBeVisible()
      await expect(field.locator('.lc-icon-setter')).toHaveCount(0)
      expect(await propOf(page, id, 'prefix')).toMatchObject({
        type: 'JSSlot',
        value: [{ componentName: 'ElTag' }],
      })
      await expect(
        frame.locator('.el-input__prefix .el-tag', { hasText: 'Custom' }),
      ).toBeVisible()

      // until the user chooses the icons, and one of them
      await field.locator('.lc-switch-trigger').click()
      await page
        .locator('.ant-dropdown:visible .ant-dropdown-menu-item', {
          hasText: '图标选择',
        })
        .click()
      await expect(field.locator('.lc-icon-setter')).toBeVisible()
      expect(await propOf(page, id, 'prefix')).toMatchObject({
        value: [{ componentName: 'ElTag' }],
      })
      await pick(field, 'Search')
      await expect(frame.locator('.el-input__prefix .el-tag')).toHaveCount(0)
      await expectIcon(
        frame.locator('.el-input__prefix'),
        await drawing(frame, 'Search'),
      )
    })

    await test.step('the type of a result', async () => {
      await clearPage(page)
      const id = await insertNode(page, {
        componentName: 'ElResult',
        props: { icon: 'success', title: 'Done' },
      })
      await page.evaluate(
        (id) =>
          window.LowCodeEngine.project.currentDocument.getNodeById(id).select(),
        id,
      )
      // the only select: the cut titles of the fields are the same
      const field = page.locator('.lc-settings-main .lc-field', {
        has: page.locator('.ant-select'),
      })
      await expect(field.locator('.ant-select')).toContainText('success')
      await expect(field.locator('.lc-icon-setter')).toHaveCount(0)
      expect(await propOf(page, id, 'icon')).toBe('success')
      await expect(frame.locator('.el-result .icon-success')).toBeVisible()
      await field.locator('.ant-select').click()
      await page
        .locator('.ant-select-dropdown:visible .ant-select-item-option', {
          hasText: 'warning',
        })
        .click()
      await expect.poll(() => propOf(page, id, 'icon')).toBe('warning')
      await expect(frame.locator('.el-result .icon-warning')).toBeVisible()
    })
    expect(errors).toEqual([])
  })

  test('drags an icon from the components pane and edits it', async ({
    page,
    runtime,
  }) => {
    const errors = collectErrors(page)
    const frame = await openDesigner(page, runtime)
    await clearPage(page)
    await showPanel(page, 'componentsPane')
    const pane = page.locator('.lowcode-component-panel')
    await pane.getByRole('tab', { name: 'Element 组件' }).click()
    const snippet = pane
      .getByRole('tabpanel')
      .locator('.snippet', { has: page.getByText('图标', { exact: true }) })
    await expect(snippet).toHaveCount(1)
    await snippet.scrollIntoViewIfNeeded()
    await snippet.hover()
    const to = await page
      .locator('iframe.lc-simulator-content-frame')
      .boundingBox()
    if (!to) throw new Error('Nowhere to drop')
    await page.mouse.down()
    // Right of the pane, which covers the canvas
    await page.mouse.move(to.x + to.width - 60, to.y + 60, { steps: 20 })
    await page.mouse.move(to.x + to.width - 60, to.y + 40, { steps: 5 })
    await page.mouse.up()
    const shown = frame.locator('.lc-page')
    await expectIcon(shown, await drawing(frame, 'StarFilled'))

    await page.evaluate(() =>
      window.LowCodeEngine.project.currentDocument.selection.clear(),
    )
    // The pane covers the left of the canvas, where the icon is
    await page.evaluate(() =>
      window.LowCodeEngine.skeleton.hidePanel('componentsPane'),
    )
    await shown.locator('svg').click()
    const selected = () =>
      page.evaluate(() =>
        window.LowCodeEngine.project.currentDocument.selection
          .getNodes()
          .map((node: any) => node.componentName as string),
      )
    await expect.poll(selected).toEqual(['ElSvgIcon'])
    const [svg] = await nodesOf(page, 'ElSvgIcon')
    expect(svg.parent).toBe('ElIcon')
    await pick(await select(page, svg.id, 'name'), 'Link')
    await expectIcon(shown, await drawing(frame, 'Link'))
    expect(errors).toEqual([])
  })

  test('drops icons and items into a menu', async ({ page, runtime }) => {
    const errors = collectErrors(page)
    const frame = await openDesigner(page, runtime)
    await clearPage(page)
    await drag(page, 'ElMenu')
    const items = frame.locator('.lc-page .el-menu-item')
    await expect(items).toHaveText(['菜单一', '菜单二'])

    await drag(page, 'ElIcon', items.first())
    await expect
      .poll(async () => (await nodesOf(page, 'ElIcon')).map((n) => n.parent))
      .toEqual(['ElMenuItem'])
    await expectIcon(items.first(), await drawing(frame, 'StarFilled'))
    await expect(items.first()).toContainText('菜单一')

    await drag(page, 'ElMenuItem', items.last())
    await expect(items).toHaveCount(3)
    expect((await nodesOf(page, 'ElMenuItem')).map((n) => n.parent)).toEqual([
      'ElMenu',
      'ElMenu',
      'ElMenu',
    ])
    expect(errors).toEqual([])
  })

  test('generates icons named like other things', async ({ page, runtime }) => {
    const errors = collectErrors(page)
    await openDesigner(page, runtime)
    await clearPage(page)
    // the components of the same name, one of each library
    for (const [componentName, more] of [
      ['ElLink', { children: 'Link' }],
      ['ElSwitch', {}],
      ['ElMenu', { children: [] }],
      ['ASwitch', {}],
      ['VanSwitch', {}],
    ] as const)
      await insert(page, { componentName, ...more })
    const names = ['Filter', 'Link', 'Menu', 'Switch']
    for (const name of names) await insert(page, icon(name))
    for (const name of names)
      await insert(page, {
        componentName: 'ElButton',
        props: { icon: slot(icon(name)) },
        children: name,
      })
    await topButton(page, '出码').click()
    const code = await generatedFile(page, 'src/pages/index.vue')
    const tags = importedIcons(code)
    expect(Object.keys(tags).sort()).toEqual(names)
    expect(new Set(Object.values(tags)).size).toBe(names.length)
    // in an ElIcon, as on the page and in the slot of the button
    for (const name of names)
      expect(
        code.match(
          new RegExp(`<ElIcon[^>]*>\\s*<${tags[name]}\\s*/>\\s*</ElIcon>`, 'g'),
        ),
      ).toHaveLength(2)
    await expect(
      page.locator('.lowcode-code-generator .ant-alert'),
    ).toHaveCount(0)
    const download = page.waitForEvent('download')
    await dialogButton(page, '下载 zip').click()
    const zip = await download
    // To install, build and run the project by hand
    if (process.env.ICONS_ZIP) await zip.saveAs(process.env.ICONS_ZIP)
    expect(errors).toEqual([])
  })
})
