import type { Page } from '@playwright/test'
import {
  clearPage,
  collectErrors,
  drag,
  expect,
  insert,
  isVue,
  nodesOf,
  openDesigner,
  pageSelector,
  test,
} from './designer'

interface Assembly {
  /** What is dragged onto the page. */
  root: string
  /** What is dragged into it. */
  part: string
  /** What is dragged into the part; a form of Vant holds its fields itself. */
  content?: string
  /** The element of the root, the part and the content on the canvas. */
  elements: [string, string, string?]
}

/** The components of `name` in the page that `parent` holds. */
const inside = async (page: Page, name: string, parent: string) =>
  (await nodesOf(page, name)).filter((node) => node.parent === parent).length

const antForm = (P: string, item: string): Assembly => ({
  root: `${P}Form`,
  part: item,
  content: `${P}Input`,
  elements: ['.ant-form', '.ant-form-item', 'input.ant-input'],
})
const FORMS: Record<'vue' | 'react', Assembly[]> = {
  vue: [
    antForm('A', 'AFormItem'),
    {
      root: 'ElForm',
      part: 'ElFormItem',
      content: 'ElInput',
      elements: ['.el-form', '.el-form-item', 'input.el-input__inner'],
    },
    {
      root: 'VanForm',
      part: 'VanField',
      elements: ['.van-form', '.van-field'],
    },
  ],
  react: [antForm('', 'Form.Item')],
}

for (const [framework, forms] of Object.entries(FORMS))
  for (const { root, part, content, elements } of forms)
    test(`assembles a form: ${[root, part, content].filter(Boolean).join(' < ')}`, {
      tag: framework === 'vue' ? '@vue' : '@react',
    }, async ({ page, runtime }) => {
      const errors = collectErrors(page)
      const frame = await openDesigner(page, runtime)
      await clearPage(page)
      await drag(page, root)
      const form = frame.locator(`${pageSelector(runtime)} ${elements[0]}`)
      await expect(form).toBeVisible()

      // its snippet has one
      const parts = form.locator(elements[1])
      await expect(parts).toHaveCount(1)
      await drag(page, part, form)
      await expect.poll(() => inside(page, part, root)).toBe(2)
      await expect(parts).toHaveCount(2)

      if (content && elements[2]) {
        const controls = form.locator(elements[2])
        const before = await controls.count()
        // an item of React comes with an input
        const empty = parts.filter({ hasNot: frame.locator(elements[2]) })
        const item = (await empty.count()) ? empty : parts.last()
        await drag(page, content, item)
        await expect(controls).toHaveCount(before + 1)
        await expect.poll(() => inside(page, content, part)).toBe(before + 1)
      }
      for (const input of await form.locator('input').all())
        await expect(input).toBeVisible()
      expect(errors).toEqual([])
    })

/** Tabs: their part and content, and the elements of a header and a page. */
const antTabs = (pane: string): Assembly => ({
  root: 'ATabs',
  part: pane,
  content: 'AButton',
  elements: ['.ant-tabs', '[role=tab]', '.ant-tabs-tabpane-active'],
})
const TABS: Record<'vue2' | 'vue3', Assembly[]> = {
  vue2: [antTabs('ATabsTabPane')],
  vue3: [antTabs('ATabPane')],
}
for (const tabs of Object.values(TABS))
  tabs.push(
    {
      root: 'ElTabs',
      part: 'ElTabPane',
      content: 'ElButton',
      elements: ['.el-tabs', '[role=tab]', '.el-tab-pane:visible'],
    },
    {
      root: 'VanTabs',
      part: 'VanTab',
      content: 'VanButton',
      elements: ['.van-tabs', '[role=tab]', '[role=tabpanel]:visible'],
    },
  )

/** How many nodes of `name` are below a node. */
const below = (page: Page, name: string, ancestor: string) =>
  page.evaluate(
    ([name, ancestor]) => {
      let count = 0
      window.LowCodeEngine.project.currentDocument.nodesMap.forEach(
        (node: any) => {
          if (node.componentName !== name) return
          for (let up = node.parent; up; up = up.parent)
            if (up.id === ancestor) count++
        },
      )
      return count
    },
    [name, ancestor],
  )

for (const library of ['A', 'El', 'Van'])
  test(`assembles a tab page: ${library}Tabs`, {
    tag: '@vue',
  }, async ({ page, runtime }) => {
    const { root, part, content, elements } = TABS[
      runtime as keyof typeof TABS
    ].find((tabs) => tabs.root === `${library}Tabs`) as Required<Assembly>
    const errors = collectErrors(page)
    const frame = await openDesigner(page, runtime)
    await clearPage(page)
    await drag(page, root)
    const tabs = frame.locator(`${pageSelector(runtime)} ${elements[0]}`)
    const headers = tabs.locator(elements[1])
    const pane = tabs.locator(elements[2] as string)
    // its snippet has two, the first one shows
    await expect(headers).toHaveText(['标签一', '标签二'])
    await expect(pane).toHaveText('内容一')

    const before = (await nodesOf(page, part)).map((node) => node.id)
    await drag(page, part, tabs)
    await expect(headers).toHaveCount(3)
    const added = (await nodesOf(page, part)).find(
      (node) => !before.includes(node.id),
    )
    expect(added?.parent).toBe(root)

    await headers.getByText('标签', { exact: true }).click()
    await expect(pane).toHaveText('内容')
    await drag(page, content, pane)
    await expect.poll(() => below(page, content, added?.id as string)).toBe(1)
    await expect(pane.locator('button')).toBeVisible()
    expect(errors).toEqual([])
  })

/** Empty containers with nothing to see on the canvas. */
const HIDDEN = new Set([
  // in the popup of a select or a menu
  'ASelectOptGroup',
  'ElOptionGroup',
  'VanDropdownItem',
  // their children are data, or what they show
  'ATableColumnGroup',
  'ATree',
  'ElDescriptions',
  'ElTable',
  'Table.ColumnGroup',
  // not open, not the active one
  'ElTabPane',
  'ElTour',
  'VanNotify',
])

/** The props opening a modal, whichever it has. */
const OPEN = [
  'v-model:show',
  'v-model:open',
  'v-model',
  'visible',
  'open',
  'show',
]

/** The entry of ant-design-vue 1 does not install the directive of its popups. */
const KNOWN = '[Vue warn]: Failed to resolve directive: ant-portal'

/** Every container of the libraries, empty, inside the parents it is restricted to. */
function containers(page: Page) {
  return page.evaluate((OPEN) => {
    const metas = window.LowCodeEngine.material.getComponentMetasMap()
    const metadata = (name: string) => metas.get(name)?.getMetadata()
    const nest = (name: string, children: object[]): any => {
      const { configure, snippets } = metadata(name)
      const { isModal, nestingRule } = configure.component
      const names = configure.props.map((prop: any) => prop.name)
      const open = OPEN.find((prop) => isModal && names.includes(prop))
      const props = {
        ...snippets[0].schema.props,
        ...(open && { [open]: true }),
      }
      const schema = { componentName: name, props, children }
      const parent = nestingRule?.parentWhitelist?.[0]
      return metadata(parent)?.snippets?.length
        ? nest(parent, [schema])
        : schema
    }
    return [...metas.keys()]
      .filter((name: string) => {
        const { group, configure, snippets } = metadata(name)
        const { isContainer, nestingRule } = configure?.component ?? {}
        return (
          / 组件$/.test(group?.['zh-CN'] ?? group ?? '') &&
          snippets?.length &&
          isContainer &&
          // in a slot of its parent only
          nestingRule?.parentWhitelist?.[0] !== 'Slot'
        )
      })
      .map((name: string) => ({ name, schema: nest(name, []) as object }))
  }, OPEN)
}

test('shows every empty container', async ({ page, runtime }) => {
  test.setTimeout(15 * 60_000)
  const errors = collectErrors(page)
  let frame = await openDesigner(page, runtime)
  const all = await containers(page)
  expect(all.length).toBeGreaterThan(isVue(runtime) ? 120 : 35)
  const failed: string[] = []
  for (const { name, schema } of all) {
    await clearPage(page)
    errors.length = 0
    await insert(page, schema)
    // the canvas renders it, instead of the placeholder of the empty page
    await page.waitForTimeout(500)
    const shows = async () => {
      const sizes = (await nodesOf(page, name)).map(({ rect }) => rect)
      // read at once, one of them may be about to go
      const placeholders = await frame
        .locator('.lc-container-placeholder')
        .evaluateAll((elements) =>
          elements.map((element) => {
            const { width, height } = element.getBoundingClientRect()
            return { width, height }
          }),
        )
      return [...sizes, ...placeholders].some(
        (size) => size && size.width > 0 && size.height > 0,
      )
    }
    const shown = HIDDEN.has(name)
      ? true
      : await expect
          .poll(shows, { timeout: 10_000 })
          .toBe(true)
          .then(
            () => true,
            () => false,
          )
    if (!shown) failed.push(`${name}: not visible`)
    const unknown = errors.filter((error) => !error.startsWith(KNOWN))
    if (unknown.length) {
      failed.push(`${name}: ${unknown.join('; ').slice(0, 200)}`)
      // a crashed render breaks the next ones
      frame = await openDesigner(page, runtime)
    }
  }
  expect(failed).toEqual([])
})
