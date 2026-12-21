import { readFileSync } from 'node:fs'
import type { Page } from '@playwright/test'
import { expect, showPanel } from '../../../e2e/designer'

const path = (name: string) => new URL(name, import.meta.url).pathname

/** A sample of page code, as the pages show it. */
export const sample = (name: string) =>
  readFileSync(path(`../snippets/page-code/${name}.js`), 'utf8')

/** Saves an image of the site. */
export async function shot(page: Page, name: string) {
  // tooltips and animations end
  await page.waitForTimeout(600)
  await page.screenshot({ path: path(`../public/guide/${name}.png`) })
}

/** The buttons of the left area, from top to bottom. */
export async function openPane(page: Page, name: string) {
  await showPanel(page, name)
  await page.waitForTimeout(400)
}

/** Closes the open pane by a click on the top area. */
export async function closePanes(page: Page) {
  await page.evaluate(() => {
    for (const name of [
      'componentsPane',
      'pagesPane',
      'codeEditor',
      'dataSourcePane',
      'outlinePane',
      'blocksPane',
    ]) {
      ;(window as any).lowcodeEngine.workbench.get(name)?.hide()
    }
  })
}

/** Adds a page in the pages pane and opens it. */
export async function addPage(page: Page, route: string) {
  await openPane(page, 'pagesPane')
  await page.locator('.lowcode-pages-add-page').click()
  await page.locator('.ant-modal:visible input').fill(route)
  await page.locator('.ant-modal-footer:visible .ant-btn-primary').click()
  await expect(
    page.locator('.lowcode-pages-item', { hasText: route }),
  ).toBeVisible()
}

/** A field of the settings pane, by its title. */
export const field = (page: Page, title: string) =>
  page
    .locator('.lc-settings-main .lc-field')
    .filter({ has: page.locator(`.lc-title-txt:text-is("${title}")`) })
    .last()

/** Selects the first node of a component. */
export async function select(page: Page, component: string) {
  await page.evaluate((component) => {
    const doc = (window as any).lowcodeEngine.project.currentDocument
    let found: any
    doc.nodesMap.forEach((node: any) => {
      if (node.componentName === component) found ??= node
    })
    found.select()
  }, component)
  await page.waitForTimeout(700)
}

/** Opens the binding dialog of a field and writes an expression. */
export async function writeBinding(page: Page, title: string, code: string) {
  const target = field(page, title)
  const fx = target.locator('.anticon-function')
  if (await fx.count()) {
    await fx.last().click()
  } else {
    // A field with several setters: the binding is one of them
    await target.locator('.lc-setter-actions').last().click()
    // The tooltip of the icon covers the menu
    await page.mouse.move(0, 0)
    await expect(page.locator('.ant-tooltip:visible')).toHaveCount(0)
    await page
      .locator('.ant-dropdown-menu-item:visible', { hasText: '变量输入' })
      .last()
      .click()
  }
  const dialog = page.locator('.ant-modal', { hasText: '变量绑定' })
  const editor = dialog.locator('.monaco-editor').first()
  await expect(editor).toBeVisible()
  await editor.click()
  await page.keyboard.press('ControlOrMeta+a')
  await page.keyboard.insertText(code)
  await page.waitForTimeout(300)
}

export async function confirmDialog(page: Page) {
  const ok = page.locator('.ant-modal-footer:visible .ant-btn-primary')
  await ok.click()
  await expect(ok).toHaveCount(0)
}

export async function bind(page: Page, title: string, code: string) {
  await writeBinding(page, title, code)
  await confirmDialog(page)
}

/** Opens the dialog that binds an event of the selected node. */
export async function openEvent(page: Page, event: string) {
  await page
    .locator('.lc-settings-main .ant-tabs-tab', { hasText: '事件' })
    .first()
    .click()
  await page.waitForTimeout(400)
  await page.locator('.lc-settings-main').getByText('组件自带事件').click()
  await page
    .locator('.event-menu-item')
    .filter({ has: page.locator(`span:text-is("${event}")`) })
    .click()
  await expect(page.locator('.event-dialog-body')).toBeVisible()
}

/** Binds an event of the selected node to a function of the page. */
export async function bindEvent(page: Page, event: string, method: string) {
  await openEvent(page, event)
  await page
    .locator('.event-list li')
    .filter({ hasText: new RegExp(`^${method}$`) })
    .click()
  await confirmDialog(page)
}

/** Writes and saves the page code in the source panel. */
export async function writeCode(page: Page, code: string) {
  await openPane(page, 'codeEditor')
  await page.waitForFunction(() =>
    (window as any).monaco?.editor
      .getEditors()
      .some((editor: any) => editor.getDomNode()?.closest('.code-editor-pane')),
  )
  await page.evaluate((code) => {
    ;(window as any).monaco.editor
      .getEditors()
      .find((editor: any) => editor.getDomNode()?.closest('.code-editor-pane'))
      .setValue(code)
  }, code)
  await page
    .locator('.code-editor-pane')
    .getByRole('button', { name: '保存' })
    .click()
  await page.waitForTimeout(500)
}

/** Opens the preview of the current page. */
export async function preview(page: Page) {
  const [popup] = await Promise.all([
    page.waitForEvent('popup'),
    page.locator('.lc-top-area button', { hasText: '预览' }).click(),
  ])
  return popup
}

/** Drags a component onto the canvas, `y` pixels from its top. */
export async function drop(page: Page, component: string, y: number) {
  await openPane(page, 'componentsPane')
  const pane = page.locator('.lowcode-component-panel')
  await pane.getByPlaceholder('搜索组件').fill(component)
  await expect(pane.locator('.lowcode-component-tabs')).toHaveCount(0)
  await page.waitForTimeout(400)
  await pane.locator(`.snippet[data-id="${component}_0"]`).hover()
  await page.mouse.down()
  const canvas = (await page
    .locator('iframe.lc-simulator-content-frame')
    .boundingBox())!
  const x = canvas.x + canvas.width / 2 + 100
  await page.mouse.move(x, canvas.y + y + 20, { steps: 10 })
  await page.mouse.move(x, canvas.y + y, { steps: 5 })
  await expect(page.locator('.lc-insertion')).toBeVisible()
  await page.mouse.up()
  await closePanes(page)
  await page.waitForTimeout(700)
}

/** Clicks a tab of the settings pane. */
export async function openTab(page: Page, name: string) {
  await page
    .locator('.lc-settings-main .ant-tabs-tab', { hasText: name })
    .first()
    .click()
  await page.waitForTimeout(500)
}

/** Replaces a text of the page in the schema panel, and saves it. */
export async function editSchema(page: Page, from: string, to: string) {
  await openPane(page, 'LowcodePluginSchema')
  await page.waitForFunction(
    (from) =>
      (window as any).monaco?.editor
        .getEditors()
        .some((editor: any) => editor.getValue().includes(from)),
    from,
  )
  await page.evaluate(
    ([from, to]) => {
      const editor = (window as any).monaco.editor
        .getEditors()
        .find((editor: any) => editor.getValue().includes(from))
      editor.setValue(editor.getValue().replace(from, to))
    },
    [from, to],
  )
}

export async function saveSchema(page: Page) {
  await page.getByRole('button', { name: '保存 Schema' }).click()
  const ok = page.locator('.ant-modal-confirm-btns .ant-btn-primary')
  await ok.click()
  await expect(ok).toHaveCount(0)
  await page.evaluate(() =>
    (window as any).lowcodeEngine.workbench.get('LowcodePluginSchema').hide(),
  )
  await page.waitForTimeout(700)
}

/** The document of the canvas. */
export async function canvas(page: Page) {
  const element = await page.waitForSelector(
    'iframe.lc-simulator-content-frame',
  )
  return (await element.contentFrame())!
}
