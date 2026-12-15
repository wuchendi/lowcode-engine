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
  test,
} from './designer'

/** Inserts a Vant button and selects it. */
async function selectButton(page: Page) {
  await clearPage(page)
  await page.evaluate(() => {
    const doc = window.lowcodeEngine.project.currentDocument
    doc
      .insertNode(doc.root, {
        componentName: 'VanButton',
        props: { text: 'Bind' },
      })
      .select()
  })
}

/** A prop of the selected node, as saved in the schema. */
function selectedProp(page: Page, name: string) {
  return page.evaluate(
    (name) =>
      window.lowcodeEngine.project.currentDocument.selection
        .getNodes()[0]
        .exportSchema().props?.[name],
    name,
  )
}

function settingsTab(page: Page, name: string) {
  return page
    .locator('.lc-settings-main .ant-tabs-tab', { hasText: name })
    .first()
    .click()
}

/** The exported project schema, as a string. */
function exportedProject(page: Page) {
  return page.evaluate(() =>
    JSON.stringify(window.lowcodeEngine.project.exportSchema()),
  )
}

/** The saved schema of a node of the current page. */
function exportedNode(page: Page, id: string) {
  return page.evaluate(
    (id) =>
      window.lowcodeEngine.project.currentDocument
        .getNodeById(id)
        .exportSchema(),
    id,
  )
}

/** Selects the first node whose `onClick` calls `this.<method>`, returns its id. */
function selectNodeCalling(page: Page, method: string) {
  return page.evaluate((method) => {
    const find = (node: any): any => {
      const value = node.getPropValue('onClick')?.value
      if (typeof value === 'string' && value.includes(`this.${method}`)) {
        return node
      }
      const children: any[] = []
      node.children?.forEach((child: any) => children.push(child))
      for (const child of children) {
        const found = find(child)
        if (found) return found
      }
    }
    const node = find(window.lowcodeEngine.project.currentDocument.root)
    node.select()
    return node.id as string
  }, method)
}

/**
 * Declares `lifeCycle` on the page meta: no runtime's Page meta lists
 * lifecycles, and the events setter offers them only when it does.
 */
function declarePageLifeCycle(page: Page, lifeCycle: string) {
  return page.evaluate(async (lifeCycle) => {
    const { material } = window.lowcodeEngine
    const meta = material
      .getAssets()
      .components.find((c: any) => c.componentName === 'Page')
    await material.loadIncrementalAssets({
      components: [
        {
          ...meta,
          configure: {
            ...meta.configure,
            supports: { ...meta.configure?.supports, lifecycles: [lifeCycle] },
          },
        },
      ],
    })
  }, lifeCycle)
}

/** Picks `name` from the events setter's menu and binds it to `method`. */
async function bindFromMenu(
  page: Page,
  menu: string,
  name: string,
  method: string,
) {
  await page
    .locator('.lc-settings-main .ant-radio-button-wrapper', { hasText: menu })
    .click()
  await page
    .locator('.event-menu .ant-menu-item', { hasText: name })
    .first()
    .click()
  const dialog = page.locator('.ant-modal', { hasText: '事件绑定' })
  await expect(dialog).toBeVisible()
  await dialog.locator('.event-name-input').fill(method)
  await dialogButton(page, '确定').click()
  await expect(dialog).toBeHidden()
}

/** The row of a bound event in the events setter's table. */
function eventRow(page: Page, name: string) {
  return page.locator('.lc-settings-main .event-table .ant-table-row', {
    hasText: name,
  })
}

const buttonComponent = (runtime: Runtime) =>
  isVue(runtime) ? 'AButton' : 'Button'

/** A root lifecycle the sample page does not use, by runtime. */
const unusedLifeCycle = (runtime: Runtime) =>
  ({
    react: 'componentWillUnmount',
    vue3: 'beforeUnmount',
    vue2: 'beforeDestroy',
  })[runtime]

test.describe('Event bindings', () => {
  test('lists the event bound by the sample', async ({ page, runtime }) => {
    const errors = collectErrors(page)
    await openDesigner(page, runtime)
    await selectNodeCalling(page, 'increase')
    await settingsTab(page, '事件')

    const row = eventRow(page, 'onClick')
    await expect(row).toHaveCount(1)
    await expect(row.locator('.related-event-name')).toHaveText('increase')
    const schema = await exportedProject(page)
    // no legacy events prop, no virtual `!events` field
    expect(schema).not.toMatch(/"(__|!)events"/)
    expect(errors).toEqual([])
  })

  test('opens the source at a bound function', async ({ page, runtime }) => {
    const errors = collectErrors(page)
    await openDesigner(page, runtime)
    await selectNodeCalling(page, 'increase')
    await settingsTab(page, '事件')
    const pane = page.locator('.code-editor-pane')
    await expect(pane).toHaveCount(0)
    // The line the cursor is in, of the editor that is typed in
    const line = () =>
      page.evaluate(() => {
        const editor = window.monaco?.editor
          .getEditors()
          .find((editor: any) => editor.hasTextFocus())
        return editor
          ?.getModel()
          .getLineContent(editor.getPosition().lineNumber)
      })

    const row = eventRow(page, 'onClick')
    await row.locator('.related-event-name').click()
    await expect(pane).toBeVisible()
    await expect.poll(line).toContain('increase(')

    // A new function is added to the code first
    await row.locator('.anticon-setting').click()
    const dialog = page.locator('.ant-modal', { hasText: '事件绑定' })
    await dialog.locator('.event-list .ant-menu-item').first().click()
    await dialog.locator('.event-name-input').fill('onClickNew')
    await dialogButton(page, '确定').click()
    await expect(dialog).toBeHidden()
    await expect(row.locator('.related-event-name')).toHaveText('onClickNew')
    await expect.poll(line).toContain('onClickNew(')
    expect(errors).toEqual([])
  })

  test('binds and unbinds a component event', async ({ page, runtime }) => {
    const errors = collectErrors(page)
    await openDesigner(page, runtime)
    await clearPage(page)
    await insert(page, { componentName: buttonComponent(runtime), props: {} })
    const id = await page.evaluate(() => {
      const node =
        window.lowcodeEngine.project.currentDocument.root.children.get(0)
      node.select()
      return node.id as string
    })
    await settingsTab(page, '事件')
    await bindFromMenu(page, '组件自带事件', 'onClick', 'onClickNew')

    await expect
      .poll(async () => (await exportedNode(page, id)).props?.onClick)
      .toMatchObject({
        type: 'JSFunction',
        value: expect.stringContaining('this.onClickNew'),
      })
    const row = eventRow(page, 'onClick')
    await expect(row.locator('.related-event-name')).toHaveText('onClickNew')

    await row.locator('.anticon-delete').click()
    await expect(row).toHaveCount(0)
    await expect
      .poll(async () => (await exportedNode(page, id)).props ?? {})
      .not.toHaveProperty('onClick')
    const schema = await exportedProject(page)
    // no legacy events prop, no virtual `!events` field
    expect(schema).not.toMatch(/"(__|!)events"/)
    expect(errors).toEqual([])
  })

  test('binds and unbinds a root lifecycle', async ({ page, runtime }) => {
    const errors = collectErrors(page)
    await openDesigner(page, runtime)
    const lifeCycle = unusedLifeCycle(runtime)
    await declarePageLifeCycle(page, lifeCycle)
    const id = await page.evaluate(() => {
      const { root } = window.lowcodeEngine.project.currentDocument
      root.select()
      return root.id as string
    })
    const before = await exportedNode(page, id)
    expect(before.lifeCycles ?? {}).not.toHaveProperty(lifeCycle)

    await settingsTab(page, '事件')
    await bindFromMenu(page, '生命周期', lifeCycle, 'onPageLifeCycle')

    await expect
      .poll(async () => (await exportedNode(page, id)).lifeCycles?.[lifeCycle])
      .toMatchObject({
        type: 'JSFunction',
        value: expect.stringContaining('this.onPageLifeCycle'),
      })
    const bound = await exportedNode(page, id)
    // the other lifecycles stay, and no prop is written
    for (const key of Object.keys(before.lifeCycles ?? {})) {
      expect(bound.lifeCycles).toHaveProperty(key)
    }
    expect(bound.props ?? {}).not.toHaveProperty(lifeCycle)
    const row = eventRow(page, lifeCycle)
    await expect(row.locator('.related-event-name')).toHaveText(
      'onPageLifeCycle',
    )

    await row.locator('.anticon-delete').click()
    await expect(row).toHaveCount(0)
    await expect
      .poll(async () => (await exportedNode(page, id)).lifeCycles ?? {})
      .not.toHaveProperty(lifeCycle)
    const unbound = await exportedNode(page, id)
    expect(unbound.props ?? {}).not.toHaveProperty(lifeCycle)
    const schema = await exportedProject(page)
    // no legacy events prop, no virtual `!events` field
    expect(schema).not.toMatch(/"(__|!)events"/)
    expect(errors).toEqual([])
  })
})

test.describe('Vue 3 setters', { tag: '@vue3' }, () => {
  test('binds a prop to a variable', async ({ page, runtime }) => {
    const errors = collectErrors(page)
    await openDesigner(page, runtime)
    await selectButton(page)

    // The {/} action of the text field opens the variable binding dialog
    const field = page
      .locator('.lc-settings-main .lc-field', { hasText: '按钮文字' })
      .first()
    await field.locator('.lc-setter-actions .lc-title').click()

    const dialog = page.locator('.ant-modal', { hasText: '变量绑定' })
    await expect(dialog).toBeVisible()
    await dialog.locator('.monaco-editor').click()
    await page.keyboard.type('this.title')
    await dialog.getByRole('button', { name: '确定' }).click()
    await expect(dialog).toBeHidden()

    await expect
      .poll(() => selectedProp(page, 'text'))
      .toMatchObject({ type: 'JSExpression', value: 'this.title' })
    expect(errors).toEqual([])
  })

  test('sets a style with the style setter', async ({ page, runtime }) => {
    const frame = await openDesigner(page, runtime)
    await selectButton(page)
    await settingsTab(page, '样式')

    const width = page
      .locator('.lc-settings-main .layout-style-container .row-container', {
        has: page.locator('.row-title', { hasText: '宽度' }),
      })
      .locator('.ant-input-number-input')
    await width.fill('120')
    await width.press('Tab')
    await expect
      .poll(() => selectedProp(page, 'style'))
      .toMatchObject({
        width: '120px',
      })
    await expect
      .poll(() =>
        frame.locator('.lce-page .van-button').evaluate((el) => el.clientWidth),
      )
      .toBeGreaterThanOrEqual(118)
  })
})
