import type { Frame, Locator, Page } from '@playwright/test'
import type { Runtime } from './designer'
import {
  clearPage,
  collectErrors,
  dialogButton,
  expect,
  isVue,
  openDesigner,
  test,
} from './designer'

/** Title of the edited field. */
const TITLE = 'E2E field'

type Json = Record<string, any>

/** A component of Ant Design, in the runtime's materials. */
const ant = (runtime: Runtime, name: string) =>
  isVue(runtime) ? `A${name}` : name

const text = (name: string, more?: Json) => ({
  name,
  title: name,
  setter: 'StringSetter',
  ...more,
})

/** A list of records which can be edited as JSON. */
const listSetter = (items: Json[], initialValue: Json, props?: Json) => [
  {
    componentName: 'ArraySetter',
    props: {
      itemSetter: {
        componentName: 'ObjectSetter',
        initialValue,
        props: { config: { items } },
      },
      ...props,
    },
  },
  { componentName: 'JsonSetter' },
]

const columnsSetter = listSetter(
  [text('title'), text('dataIndex')],
  { title: 'New', dataIndex: 'new' },
  { childrenKey: 'children' },
)

const optionsSetter = listSetter(
  [text('label', { isRequired: true }), text('value', { isRequired: true })],
  { label: 'New', value: 'new' },
)

/**
 * Edits the prop `name` of `component` with `setter`, as its meta would say.
 * The only prop: selecting a node writes the default values of the others,
 * some of which change what the canvas shows.
 */
async function overrideSetter(
  page: Page,
  component: string,
  name: string,
  setter: unknown,
) {
  const field = { name, title: TITLE, setter, supportVariable: true }
  await page.evaluate(
    async ({ component, field }) => {
      const { material } = window.lowcodeEngine
      const meta = material
        .getAssets()
        .components.find((c: any) => c.componentName === component)
      await material.loadIncrementalAssets({
        components: [
          { ...meta, configure: { ...meta.configure, props: [field] } },
        ],
      })
    },
    { component, field },
  )
}

interface Edited {
  frame: Frame
  errors: string[]
  /** The field of the prop. */
  field: Locator
  /** The prop, as saved in the project schema. */
  value: () => Promise<any>
  /** Selects the node. */
  select: () => Promise<void>
}

/** Opens the designer with one node, selected, whose prop `name` is edited. */
async function edit(
  page: Page,
  runtime: Runtime,
  node: { componentName: string; props: Json; children?: unknown },
  name: string,
  setter: unknown,
): Promise<Edited> {
  const errors = collectErrors(page)
  const frame = await openDesigner(page, runtime)
  await overrideSetter(page, node.componentName, name, setter)
  await clearPage(page)
  const id = await page.evaluate((node) => {
    const doc = window.lowcodeEngine.project.currentDocument
    return doc.insertNode(doc.root, node).id as string
  }, node)
  const value = async () => {
    const nodes = await exportedNodes(page)
    return nodes.find((node) => node.id === id)?.props?.[name]
  }
  const select = () =>
    page.evaluate(
      (id) =>
        window.lowcodeEngine.project.currentDocument.getNodeById(id).select(),
      id,
    )
  const before = await value()
  await select()
  const field = page
    .locator('.lc-settings-main .lc-field', { hasText: TITLE })
    .last()
  await expect(field).toBeVisible()
  // Showing a value does not change it
  expect(await value()).toEqual(before)
  return { frame, errors, field, value, select }
}

/** The nodes of the pages of the exported project. */
function exportedNodes(page: Page): Promise<Json[]> {
  return page.evaluate(() => {
    const nodes: any[] = []
    const visit = (node: any) => {
      nodes.push(node)
      if (Array.isArray(node.children)) node.children.forEach(visit)
    }
    window.lowcodeEngine.project
      .exportSchema('save')
      .componentsTree.forEach(visit)
    return nodes
  })
}

/** No error, and no state of the setters in the exported schema. */
async function expectClean(page: Page, errors: string[]) {
  const schema = await page.evaluate(() =>
    JSON.stringify(window.lowcodeEngine.project.exportSchema('save')),
  )
  expect(schema).not.toContain('_unsafe_MixedSetter_')
  expect(errors).toEqual([])
}

const rows = (root: Locator) =>
  root.locator(
    // not the rows of a popup or a list inside
    '.lc-sortable:not(.lc-sortable .lc-sortable) > .lc-sortable-card > .lc-listitem',
  )
const addRow = (root: Locator) =>
  root.locator('.lc-setter-list-add button').first().click()
const removeRow = (row: Locator) => row.locator('.lc-listitem-action').click()
const editRow = (row: Locator) =>
  row.locator('.lc-setter-object-row-edit').click()

/** The popup of the last opened record. */
const popup = (page: Page) => page.locator('.lc-ballon-popover').last()

const closePopup = async (page: Page) => {
  await page.locator('.lc-ballon-popover .anticon-close').first().click()
  await expect(page.locator('.lc-ballon-popover')).toHaveCount(0)
}

/** The field named `title` of a record's popup. */
const recordField = (root: Locator, title: string) =>
  root
    .locator('.lc-field', {
      has: root.page().locator('.lc-field-title', { hasText: title }),
    })
    .last()

const input = (root: Locator) => root.locator('input.ant-input').first()

/** Switches a field to another of its setters. */
async function switchSetter(field: Locator, title: string) {
  await field
    .locator('.lc-field-body')
    .first()
    .locator('> .lc-setter-mixed > .lc-setter-actions .lc-switch-trigger')
    .click()
  await field
    .page()
    .locator('.ant-dropdown:visible .ant-dropdown-menu-item', {
      hasText: title,
    })
    .click()
}

/** Replaces the value in the JSON dialog `button` opens. */
async function editJson(button: Locator, value: unknown) {
  const page = button.page()
  await button.click()
  const dialog = page.locator('.ant-modal:visible', { hasText: '编辑数据' })
  const editor = dialog.locator('.monaco-editor').first()
  await expect(editor.locator('.view-line').first()).toBeVisible()
  // Typed, it would get the closing brackets twice
  await editor.evaluate((element, text) => {
    window.monaco.editor
      .getEditors()
      .find((editor: any) => editor.getDomNode().contains(element))
      .setValue(text)
  }, JSON.stringify(value))
  await dialogButton(page, '确定').click()
  await expect(dialog).toBeHidden()
}

const jsonButton = (root: Locator) => root.locator('.lc-setter-json-edit')

const undo = (page: Page) =>
  page.evaluate(() =>
    window.lowcodeEngine.project.currentDocument.history.back(),
  )

const table = (runtime: Runtime, columns: unknown) => ({
  componentName: ant(runtime, 'Table'),
  props: { columns, dataSource: [{ key: '1', name: 'Ann', age: 18 }] },
})

const select = (runtime: Runtime, options: unknown, value = '1') => ({
  componentName: ant(runtime, 'Select'),
  props: { options, value, style: { width: '200px' } },
})

test('selects and edits a table with the meta of its materials @react', async ({
  page,
  runtime,
}) => {
  const errors = collectErrors(page)
  const frame = await openDesigner(page, runtime)
  await clearPage(page)
  const id = await page.evaluate(
    (node) => {
      const doc = window.lowcodeEngine.project.currentDocument
      return doc.insertNode(doc.root, node).id as string
    },
    table(runtime, [{ title: 'Name', dataIndex: 'name' }]),
  )
  const shown = frame.locator('.ant-table-wrapper')
  await expect(shown.locator('tbody')).toContainText('Ann')

  // Hover
  await shown.locator('tbody td').first().hover()
  await expect(page.locator('.lc-borders-detecting')).toBeVisible()

  // Select
  await shown.locator('tbody td').first().click()
  await expect(page.locator('.lc-borders-selecting')).toBeVisible()
  expect(
    await page.evaluate(
      () => window.lowcodeEngine.project.currentDocument.selection.selected,
    ),
  ).toEqual([id])

  // Measure
  const rect = await page.evaluate((id) => {
    const doc = window.lowcodeEngine.project.currentDocument
    const { width, height } = doc.getNodeById(id).getRect()
    return { width, height }
  }, id)
  const box = await shown.evaluate((element) => {
    const { width, height } = element.getBoundingClientRect()
    return { width, height }
  })
  expect(rect).toEqual(box)
  expect(rect.height).toBeGreaterThan(0)

  // Edit
  await expect(shown.locator('thead')).toBeVisible()
  await page
    .locator('.lc-settings-main .lc-field', { hasText: '是否显示表头' })
    .locator('.ant-switch')
    .first()
    .click()
  await expect(shown.locator('thead')).toHaveCount(0)
  await expect(shown.locator('tbody')).toContainText('Ann')

  // Alive: the next node can be selected, the table removed
  await page.evaluate((id) => {
    const doc = window.lowcodeEngine.project.currentDocument
    doc.root.select()
    doc.getNodeById(id).select()
  }, id)
  await expect(
    page.locator('.lc-settings-main .lc-field').first(),
  ).toBeVisible()
  await page.evaluate(
    (id) =>
      window.lowcodeEngine.project.currentDocument.getNodeById(id).remove(),
    id,
  )
  await expect(shown).toHaveCount(0)
  await expectClean(page, errors)
})

test.describe('Lists of records', () => {
  test('edits the columns of a table', async ({ page, runtime }) => {
    const name = {
      title: 'Name',
      dataIndex: 'name',
      customProp: { kept: [1] },
      [isVue(runtime) ? 'customRender' : 'render']: {
        type: 'JSFunction',
        value: "function () { return 'rendered' }",
      },
    }
    const age = { title: 'Age', dataIndex: 'age' }
    const { frame, errors, field, value, select } = await edit(
      page,
      runtime,
      table(runtime, [name, age]),
      'columns',
      columnsSetter,
    )
    expect(await value()).toEqual([name, age])
    const header = frame.locator('.ant-table-thead')
    await expect(header).toContainText('Name')
    await expect(frame.locator('.ant-table-tbody')).toContainText('rendered')

    // Add
    await addRow(field)
    await expect(rows(field)).toHaveCount(3)
    const added = { title: 'New', dataIndex: 'new' }
    await expect.poll(value).toEqual([name, age, added])
    await expect(header).toContainText('New')

    // Edit in the popup of the record
    await editRow(rows(field).nth(2))
    await input(recordField(popup(page), 'title')).fill('Added')
    await input(recordField(popup(page), 'dataIndex')).fill('added')
    Object.assign(added, { title: 'Added', dataIndex: 'added' })
    await expect.poll(value).toEqual([name, age, added])
    await expect(header).toContainText('Added')
    await expect(rows(field).nth(2)).toContainText('Added')
    await closePopup(page)

    // Sort
    await rows(field)
      .nth(2)
      .locator('.lc-listitem-handler')
      .dragTo(rows(field).nth(0), { targetPosition: { x: 20, y: 2 } })
    await expect.poll(value).toEqual([added, name, age])
    await expect(rows(field).nth(0)).toContainText('Added')
    await expect(header.locator('th').first()).toContainText('Added')

    // Group
    await editRow(rows(field).nth(1))
    await addRow(recordField(popup(page), '子项'))
    const child = { title: 'New', dataIndex: 'new' }
    await expect
      .poll(value)
      .toEqual([added, { ...name, children: [child] }, age])
    await editRow(rows(recordField(popup(page), '子项')).first())
    await expect(page.locator('.lc-ballon-popover')).toHaveCount(2)
    await input(recordField(popup(page), 'title')).fill('Child')
    child.title = 'Child'
    const group = { ...name, children: [child] }
    await expect.poll(value).toEqual([added, group, age])
    await expect(header.locator('tr')).toHaveCount(2)
    await expect(header.locator('tr').nth(1)).toHaveText('Child')
    await closePopup(page)

    // Remove. The history merges the changes of one second into one step
    await page.waitForTimeout(1500)
    await removeRow(rows(field).nth(0))
    await expect.poll(value).toEqual([group, age])
    await expect(rows(field)).toHaveCount(2)
    await expect(header).not.toContainText('Added')

    // Undo
    await page.waitForTimeout(1500)
    await undo(page)
    await expect.poll(value).toEqual([added, group, age])
    // Undo rebuilds the nodes, which clears the selection
    await select()
    await expect(rows(field)).toHaveCount(3)
    await expect(header.locator('th').first()).toContainText('Added')
    await expectClean(page, errors)
  })

  test('opens the records of every level', async ({ page, runtime }) => {
    /** Four columns, each the child of the one before. */
    const columns = (title: string, level = 0): Json => ({
      title: `${title}${level}`,
      dataIndex: `column${level}`,
      ...(level < 3 && { children: [columns(title, level + 1)] }),
    })
    const { errors, field, value, frame } = await edit(
      page,
      runtime,
      table(runtime, [columns('L')]),
      'columns',
      columnsSetter,
    )
    const popups = page.locator('.lc-ballon-popover')
    let list = field
    for (let level = 0; level < 4; level++) {
      await editRow(rows(list).first())
      await expect(popups).toHaveCount(level + 1)
      const opened = popups.last()
      await expect(opened.locator('.lc-ballon').first()).toBeInViewport({
        ratio: 0.99,
      })
      const title = input(recordField(opened, 'title'))
      await expect(title).toHaveValue(`L${level}`)
      await title.click()
      await title.fill(`Edited ${level}`)
      list = recordField(opened, '子项')
    }
    const edited = [columns('Edited ')]
    await expect.poll(value).toEqual(edited)
    await expect(frame.locator('.ant-table-thead tr')).toHaveCount(4)

    // Back to each level above, from the last
    for (let level = 2; level >= 0; level--) {
      await popups.last().locator('.anticon-close').last().click()
      await expect(popups).toHaveCount(level + 1)
      const title = input(recordField(popups.last(), 'title'))
      await title.click()
      await expect(title).toHaveValue(`Edited ${level}`)
    }
    expect(await value()).toEqual(edited)
    await expectClean(page, errors)
  })

  test('edits the options of a select', async ({ page, runtime }) => {
    const one = { label: 'One', value: '1', customProp: 'kept' }
    const { frame, errors, field, value } = await edit(
      page,
      runtime,
      select(runtime, [one], '2'),
      'options',
      optionsSetter,
    )
    const shown = frame.locator('.ant-select').first()

    await addRow(field)
    await expect.poll(value).toEqual([one, { label: 'New', value: 'new' }])
    const inputs = rows(field).nth(1).locator('input.ant-input')
    await inputs.nth(0).fill('Two')
    await inputs.nth(1).fill('2')
    const list = [one, { label: 'Two', value: '2' }]
    await expect.poll(value).toEqual(list)
    await expect(shown).toContainText('Two')

    // As JSON, edited, and back
    await switchSetter(field, 'JSON')
    await expect(jsonButton(field)).toBeVisible()
    expect(await value()).toEqual(list)
    const edited = [
      one,
      { label: 'Deux', value: '2', disabled: false },
      { label: 'Three', value: '3' },
    ]
    await editJson(jsonButton(field), edited)
    await expect.poll(value).toEqual(edited)
    await expect(shown).toContainText('Deux')
    await switchSetter(field, '列表')
    await expect(rows(field)).toHaveCount(3)
    expect(await value()).toEqual(edited)

    // As a variable, and back
    await switchSetter(field, '变量')
    await expect
      .poll(value)
      .toMatchObject({ type: 'JSExpression', mock: edited })
    await field.locator('input').first().fill('this.missingOptions')
    await expect
      .poll(value)
      .toMatchObject({ value: 'this.missingOptions', mock: edited })
    await switchSetter(field, '列表')
    await expect(rows(field)).toHaveCount(3)
    await expect.poll(value).toEqual(edited)
    await expect(shown).toContainText('Deux')
    await expectClean(page, errors)
  })

  for (const component of ['Table', 'Select']) {
    test(`shows a ${component} bound to nothing yet`, async ({
      page,
      runtime,
    }) => {
      const isTable = component === 'Table'
      const list = isTable
        ? [{ title: 'Name', dataIndex: 'name' }]
        : [{ label: 'One', value: '1' }]
      const { frame, errors, field, value } = await edit(
        page,
        runtime,
        (isTable ? table : select)(runtime, list),
        isTable ? 'columns' : 'options',
        isTable ? columnsSetter : optionsSetter,
      )
      const shown = frame.locator(isTable ? '.ant-table' : '.ant-select')
      const content = isTable ? 'Name' : 'One'
      await expect(shown.first()).toContainText(content)
      await switchSetter(field, '变量')
      await expect
        .poll(value)
        .toEqual({ type: 'JSExpression', value: '', mock: list })
      // The canvas renders the change in its own time
      await page.waitForTimeout(1000)
      await expect(shown.first()).toBeAttached()
      await switchSetter(field, '列表')
      await expect.poll(value).toEqual(list)
      await expect(shown.first()).toContainText(content)
      await expectClean(page, errors)
    })
  }

  test('edits as JSON the items that are no records', async ({
    page,
    runtime,
  }) => {
    const { errors, field, value } = await edit(
      page,
      runtime,
      // A prop the canvas does not read: the libraries throw on such options
      { componentName: ant(runtime, 'Select'), props: { e2e: ['a', 'b'] } },
      'e2e',
      optionsSetter,
    )
    await expect(rows(field)).toHaveCount(2)
    await expect(jsonButton(field)).toHaveCount(2)
    expect(await value()).toEqual(['a', 'b'])
    await editJson(jsonButton(rows(field).nth(1)), 'c')
    await expect.poll(value).toEqual(['a', 'c'])
    const record = { label: 'D', value: 'd' }
    await switchSetter(field, 'JSON')
    await editJson(jsonButton(field), ['a', record])
    await expect.poll(value).toEqual(['a', record])
    await switchSetter(field, '列表')
    await expect(rows(field)).toHaveCount(2)
    expect(await value()).toEqual(['a', record])
    await expectClean(page, errors)
  })

  test('keeps an expression, which can be edited as JSON', async ({
    page,
    runtime,
  }) => {
    const expression = { type: 'JSExpression', value: 'this.missingOptions' }
    const { errors, field, value } = await edit(
      page,
      runtime,
      select(runtime, expression),
      'options',
      optionsSetter,
    )
    await expect(field.locator('input').first()).toHaveValue(expression.value)
    for (const setter of ['列表', 'JSON']) {
      await switchSetter(field, setter)
      await expect(jsonButton(field)).toBeVisible()
      expect(await value()).toEqual(expression)
    }
    const list = [{ label: 'One', value: '1' }]
    await editJson(jsonButton(field), list)
    await expect.poll(value).toEqual(list)
    await switchSetter(field, '列表')
    await expect(rows(field)).toHaveCount(1)
    await expectClean(page, errors)
  })

  test('keeps an object, which is edited as JSON', async ({
    page,
    runtime,
  }) => {
    // A prop the canvas does not read
    const { errors, field, value } = await edit(
      page,
      runtime,
      { componentName: ant(runtime, 'Select'), props: { e2e: { a: [1] } } },
      'e2e',
      optionsSetter,
    )
    await expect(jsonButton(field)).toBeVisible()
    await editJson(jsonButton(field), { a: [1, 2], b: 'c' })
    await expect.poll(value).toEqual({ a: [1, 2], b: 'c' })
    await expectClean(page, errors)
  })

  test('picks colors and dates in a record', async ({ page, runtime }) => {
    const one = { label: 'One', value: '1' }
    const { errors, field, value } = await edit(
      page,
      runtime,
      select(runtime, [one]),
      'options',
      listSetter(
        [
          text('label'),
          { name: 'color', title: 'color', setter: 'ColorSetter' },
          {
            name: 'date',
            title: 'date',
            setter: {
              componentName: 'DateSetter',
              props: { format: 'YYYY-MM-DD' },
            },
          },
        ],
        one,
      ),
    )
    await editRow(rows(field).first())
    const record = popup(page)
    await recordField(record, 'color')
      .locator('.ant-color-picker-trigger')
      .click()
    const palette = page.locator('.ant-color-picker-palette:visible')
    // Again when the panel was still opening, and the click beside it
    await expect(async () => {
      await palette.click({ position: { x: 40, y: 40 } })
      await expect
        .poll(value, { timeout: 2000 })
        .toEqual([{ ...one, color: expect.stringMatching(/^#[\da-f]{6}$/) }])
    }).toPass()
    const { color } = (await value())[0]
    await expect(input(recordField(record, 'color'))).toHaveValue(color)
    // Closes the color panel, not the popup
    await record.locator('.ant-popover-title').first().click()
    await expect(palette).toBeHidden()

    await recordField(record, 'date').locator('.ant-picker input').click()
    await page
      .locator('.ant-picker-dropdown:visible .ant-picker-cell-in-view')
      .filter({ hasText: /^15$/ })
      .click()
    await expect
      .poll(value)
      .toEqual([
        { ...one, color, date: expect.stringMatching(/^\d{4}-\d\d-15$/) },
      ])
    await expect(page.locator('.ant-picker-dropdown:visible')).toHaveCount(0)
    await expect(record).toBeVisible()
    await input(recordField(record, 'label')).fill('Edited')
    await expect
      .poll(value)
      .toMatchObject([{ label: 'Edited', value: '1', color }])
    await expectClean(page, errors)
  })
})

/** Opens the icons of a field, with `search` typed. */
async function searchIcons(field: Locator, search: string) {
  const icons = field.page().locator('.lowcode-icon-setter-popup:visible')
  await field.locator('.lc-icon-setter input').click()
  await expect(icons.locator('li').nth(50)).toBeAttached()
  await icons.locator('input').fill(search)
  return icons.locator('li')
}

/** The icon of a button, by runtime: how it is set, saved and drawn. */
function buttonIcon(runtime: Runtime) {
  return {
    vue2: {
      setter: { componentName: 'CIconSetter', props: { library: 'antd3' } },
      name: 'shopping-cart',
      value: 'shopping-cart',
      drawn: '.ant-btn .anticon-shopping-cart svg',
    },
    vue3: elementIcon('vant', 'VanIcon', 'name', 'cart-o', '.van-icon-cart-o'),
    // A component showing the name: these materials have no icon component
    react: elementIcon(
      'antd',
      'Badge',
      'count',
      'ShoppingCartOutlined',
      '[title="ShoppingCartOutlined"]',
    ),
  }[runtime]
}

function elementIcon(
  library: string,
  component: string,
  nameProp: string,
  name: string,
  drawn: string,
) {
  return {
    setter: [
      { componentName: 'CIconSetter', props: { library, component, nameProp } },
      { componentName: 'SlotSetter' },
    ],
    name,
    value: {
      type: 'JSSlot',
      value: [{ componentName: component, props: { [nameProp]: name } }],
    },
    drawn: `.ant-btn ${drawn}`,
  }
}

const button = (runtime: Runtime, props: Json = {}) => ({
  componentName: ant(runtime, 'Button'),
  props,
  children: 'Button',
})

test.describe('Icons', () => {
  test('picks the icon of a button', async ({ page, runtime }) => {
    const icon = buttonIcon(runtime)
    const { frame, errors, field, value } = await edit(
      page,
      runtime,
      button(runtime),
      'icon',
      icon.setter,
    )
    await expect(frame.locator('.ant-btn')).toContainText('Button')
    const found = await searchIcons(field, 'CART')
    await expect(found.first()).toHaveAttribute('title', /cart/i)
    for (const title of await found.evaluateAll((items) =>
      items.map((item) => item.getAttribute('title')),
    )) {
      expect(title).toMatch(/cart/i)
    }
    await found.and(page.locator(`[title="${icon.name}"]`)).click()
    if (typeof icon.value === 'string') {
      await expect.poll(value).toEqual(icon.value)
    } else {
      await expect.poll(value).toMatchObject(icon.value)
    }
    await expect(field.locator('.lc-icon-setter input').first()).toHaveValue(
      icon.name,
    )
    await expect(frame.locator(icon.drawn)).toBeVisible()

    await field.locator('.lc-icon-setter-clear').click()
    await expect.poll(value).toBeUndefined()
    await expect(frame.locator(icon.drawn)).toHaveCount(0)
    await expect(frame.locator('.ant-btn')).toContainText('Button')
    await expectClean(page, errors)
  })

  test('leaves other slot content to the slot setter', async ({
    page,
    runtime,
  }) => {
    const content = {
      type: 'JSSlot',
      value: [
        {
          componentName: ant(runtime, 'Tag'),
          props: {},
          children: 'Custom icon',
        },
      ],
    }
    const { errors, field, value } = await edit(
      page,
      runtime,
      // The icon of a Vue 2 Ant Design button is no slot
      runtime === 'vue2'
        ? { componentName: 'VanButton', props: { icon: content } }
        : button(runtime, { icon: content }),
      'icon',
      [
        { componentName: 'CIconSetter', props: { component: 'Badge' } },
        { componentName: 'SlotSetter' },
      ],
    )
    await expect(field.locator('.lc-setter-slot')).toBeVisible()
    await expect(field.locator('.lc-icon-setter')).toHaveCount(0)
    const slot = await value()
    expect(slot).toMatchObject({
      type: 'JSSlot',
      value: [{ componentName: ant(runtime, 'Tag') }],
    })
    expect(JSON.stringify(slot)).toContain('Custom icon')
    await expectClean(page, errors)
  })

  for (const library of ['element', 'element-plus', 'vant', 'antd', 'antd3'])
    test(`draws nothing over the icons of ${library}`, async ({
      page,
      runtime,
    }) => {
      const { errors, field } = await edit(
        page,
        runtime,
        button(runtime),
        // Any text
        'title',
        { componentName: 'CIconSetter', props: { library } },
      )
      const icons = await searchIcons(field, '')
      for (const icon of [icons.first(), icons.nth(50)])
        await expect(icon).toHaveCSS('list-style-type', 'none')
      await expect(
        page.locator('.lowcode-icon-setter-popup .lowcode-icon-list'),
      ).toHaveCSS('padding-left', '0px')
      await expectClean(page, errors)
    })

  test('lists the Ant Design icons', async ({ page, runtime }) => {
    const { errors, field, value } = await edit(
      page,
      runtime,
      button(runtime),
      // Any text
      'title',
      { componentName: 'CIconSetter', props: { library: 'antd' } },
    )
    const found = await searchIcons(field, 'ShoppingCart')
    await expect(found).toHaveCount(1)
    await expect(found.locator('svg')).toBeVisible()
    await found.click()
    await expect.poll(value).toBe('ShoppingCartOutlined')
    await expect(field.locator('.ant-input-prefix svg')).toBeVisible()
    await field.locator('.lc-icon-setter-clear').click()
    await expect.poll(value).toBeUndefined()
    await expectClean(page, errors)
  })
})

test('shows the controls of a list in full', async ({ page, runtime }) => {
  const { field } = await edit(
    page,
    runtime,
    select(runtime, [{ label: 'One', value: '1' }]),
    'options',
    optionsSetter,
  )
  const row = rows(field).first()
  const control = (await input(row).boundingBox())!
  // The body hides what is outside of it
  const body = (await row.locator('.lc-listitem-body').boundingBox())!
  expect(control.y).toBeGreaterThanOrEqual(body.y)
  expect(control.y + control.height).toBeLessThanOrEqual(body.y + body.height)
})
