import type { Frame, Locator, Page } from '@playwright/test'
import type { Runtime } from './designer'
import {
  clearPage,
  collectErrors,
  expect,
  openDesigner,
  pageSelector,
  test,
} from './designer'

type Json = Record<string, any>
interface Edit {
  /** `Component.prop` of the generated metas. */
  path: string
  node?: Json
  /** The icon to pick, the color to type, or else the list to edit. */
  icon?: string
  color?: string
  /** What the canvas shows after the edit. */
  shows: string
  text?: string
  /** A CSS property of it, and its value. */
  css?: [string, string]
}

const COLOR = '#ff0000'
const RED = 'rgb(255, 0, 0)'

const table = {
  props: {
    columns: [{ title: 'Name', dataIndex: 'name', key: 'name' }],
    dataSource: [{ key: '1', name: 'Ann' }],
  },
}
const options = { props: { options: [{ label: 'One', value: '1' }] } }
const tree = { props: { data: [{ id: '1', label: 'One' }] } }

const EDITS: Record<Runtime, Edit[]> = {
  vue2: [
    { path: 'ElButton.icon', icon: 'el-icon-search', shows: '.el-icon-search' },
    { path: 'ElTree.data', node: tree, shows: '.el-tree-node', text: 'One' },
    {
      path: 'ElTag.color',
      color: COLOR,
      shows: '.el-tag',
      css: ['background-color', RED],
    },
    { path: 'VanButton.icon', icon: 'search', shows: '.van-icon-search' },
    {
      path: 'VanTag.color',
      color: COLOR,
      shows: '.van-tag',
      css: ['background-color', RED],
    },
    { path: 'AButton.icon', icon: 'search', shows: '.anticon-search' },
    { path: 'ATable.columns', node: table, shows: 'th', text: 'Name' },
    {
      path: 'ATag.color',
      color: COLOR,
      shows: '.ant-tag',
      css: ['background-color', RED],
    },
  ],
  vue3: [
    { path: 'AButton.icon', icon: 'SearchOutlined', shows: '.anticon-search' },
    { path: 'AInput.prefix', icon: 'SearchOutlined', shows: '.anticon-search' },
    { path: 'ATable.columns', node: table, shows: 'th', text: 'Name' },
    {
      path: 'ATag.color',
      color: COLOR,
      shows: '.ant-tag',
      css: ['background-color', RED],
    },
    {
      path: 'ElRadioGroup.options',
      node: options,
      shows: '.el-radio',
      text: 'One',
    },
    {
      path: 'ElTag.color',
      color: COLOR,
      shows: '.el-tag',
      css: ['background-color', RED],
    },
    { path: 'VanButton.icon', icon: 'search', shows: '.van-icon-search' },
    {
      path: 'VanTag.color',
      color: COLOR,
      shows: '.van-tag',
      css: ['background-color', RED],
    },
  ],
  react: [
    { path: 'Button.icon', icon: 'SearchOutlined', shows: '.anticon-search' },
    { path: 'Icon.type', icon: 'SearchOutlined', shows: '.anticon-search' },
    { path: 'Table.columns', node: table, shows: 'th', text: 'Name' },
    {
      path: 'Tabs.items',
      node: { props: { items: [{ key: '1', label: 'One' }] } },
      shows: '.ant-tabs-tab',
      text: 'One',
    },
    {
      path: 'Tag.color',
      color: COLOR,
      shows: '.ant-tag',
      // the tint of the color
      css: ['background-color', 'rgb(255, 229, 229)'],
    },
  ],
}

/** The field of a prop in the settings pane, by the title of its meta. */
async function fieldOf(page: Page, component: string, prop: string) {
  const title = await page.evaluate(
    ({ component, prop }) => {
      const { title } = window.LowCodeEngine.material
        .getAssets()
        .components.find((c: any) => c.componentName === component)
        .configure.props.find((p: any) => p.name === prop)
      return title.label['zh-CN'] as string
    },
    { component, prop },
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

async function pickIcon(field: Locator, name: string) {
  const icons = field.page().locator('.lowcode-icon-setter-popup:visible')
  await field.locator('.lc-icon-setter input').click()
  await expect(icons.locator('li').nth(50)).toBeAttached()
  await icons.locator('input').fill(name)
  await icons.locator(`li[title="${name}"]`).click()
}

/** Adds two records and renames the first one. */
async function editList(
  field: Locator,
  frame: Frame,
  { shows, text = '' }: Edit,
) {
  const shown = frame.locator(shows)
  const rows = field.locator('.lc-sortable > .lc-sortable-card > .lc-listitem')
  await expect(rows).toHaveCount(1)
  await field.locator('.lc-setter-list-add button').first().click()
  await field.locator('.lc-setter-list-add button').first().click()
  await expect(rows).toHaveCount(3)
  await expect(shown).toHaveCount(3)

  // the field of the row that shows the text
  const inputs = rows.first().locator('input.ant-input')
  const at = await inputs.evaluateAll(
    (elements, text) =>
      elements.findIndex((e) => (e as HTMLInputElement).value === text),
    text,
  )
  await inputs.nth(at).fill('Renamed')
  await expect(shown.first()).toContainText('Renamed')
}

test('edits icons, lists and colors with the setters of the materials', async ({
  page,
  runtime,
}) => {
  test.setTimeout((1 + EDITS[runtime].length) * 60_000)
  const errors = collectErrors(page)
  const frame = await openDesigner(page, runtime)
  for (const edit of EDITS[runtime])
    await test.step(edit.path, async () => {
      const at = edit.path.lastIndexOf('.')
      const component = edit.path.slice(0, at)
      const prop = edit.path.slice(at + 1)
      await clearPage(page)
      const id = await page.evaluate(
        ({ component, node }) => {
          const { project, material } = window.LowCodeEngine
          const doc = project.currentDocument
          const { schema } = material.getComponentMeta(component).getMetadata()
            .snippets[0]
          const inserted = doc.insertNode(doc.root, node ?? schema)
          inserted.select()
          return inserted.id as string
        },
        {
          component,
          node: edit.node && { componentName: component, ...edit.node },
        },
      )
      const value = () =>
        page.evaluate(
          ({ id, prop }) =>
            window.LowCodeEngine.project.currentDocument
              .getNodeById(id)
              .exportSchema('save').props?.[prop],
          { id, prop },
        )
      const shown = frame.locator(`${pageSelector(runtime)} ${edit.shows}`)
      const field = await fieldOf(page, component, prop)
      if (edit.icon) {
        await pickIcon(field, edit.icon)
        await expect(shown).toBeVisible()
      } else if (edit.color) {
        const input = field.locator('.lowcode-setter-color input').first()
        await input.fill(edit.color)
        await input.press('Enter')
        await expect(shown).toHaveCSS(...edit.css!)
      } else {
        await editList(field, frame, edit)
        // every new record has its own key
        const list: Json[] = await value()
        for (const key of ['key', 'id', 'value'])
          if (key in list[1])
            expect(new Set(list.map((record) => record[key])).size).toBe(3)
      }
    })
  expect(errors).toEqual([])
})

test('selecting a select writes no wrong default', { tag: '@react' }, async ({
  page,
  runtime,
}) => {
  const frame = await openDesigner(page, runtime)
  await clearPage(page)
  await page.evaluate(() => {
    const doc = window.LowCodeEngine.project.currentDocument
    doc
      .insertNode(doc.root, {
        componentName: 'Select',
        props: { value: '1', options: [{ label: 'One', value: '1' }] },
      })
      .select()
  })
  await fieldOf(page, 'Select', 'options')
  await expect(frame.locator('.ant-select')).toContainText('One')
})
