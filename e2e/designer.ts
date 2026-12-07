import type { Frame, Locator, Page } from '@playwright/test'
import { test as base, expect } from '@playwright/test'

export { expect } from '@playwright/test'

/** Runtime of the designer canvas (`?runtime=`), one Playwright project each. */
export type Runtime = 'vue2' | 'vue3' | 'react'

/** The tests, with the `runtime` option set by the Playwright project. */
export const test = base.extend<{ runtime: Runtime }>({
  runtime: ['vue3', { option: true }],
})

export const isVue = (runtime: Runtime) => runtime !== 'react'

/** The root element of the page in the canvas. */
export function pageSelector(runtime: Runtime) {
  return isVue(runtime) ? '.lc-page' : '.lce-page'
}

/** A component of the runtime's materials showing `text`. */
export function textNode(runtime: Runtime, text: string) {
  return isVue(runtime)
    ? { componentName: 'VanButton', props: { text } }
    : { componentName: 'Typography.Text', props: { children: text } }
}

/** Errors of the designer page and its simulator. */
export function collectErrors(page: Page) {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  return errors
}

/** Requests of the designer and its canvas to hosts other than `baseURL`. */
export function collectExternalRequests(page: Page, baseURL?: string) {
  const external = new Set<string>()
  const { origin } = new URL(baseURL ?? '')
  page.on('request', (request) => {
    // Images of the page being designed are its content
    const canvas = request.frame() !== page.mainFrame()
    if (canvas && request.resourceType() === 'image') return
    const url = new URL(request.url())
    if (/^https?:$/.test(url.protocol) && url.origin !== origin) {
      external.add(`${url.origin}${url.pathname}`)
    }
  })
  return external
}

/**
 * Opens the designer with a runtime, in Chinese unless `locale` says
 * otherwise, and waits for its canvas to render.
 */
export async function openDesigner(
  page: Page,
  runtime: Runtime,
  locale: 'zh-CN' | 'en-US' = 'zh-CN',
): Promise<Frame> {
  await page.addInitScript((locale) => {
    // Runs in every frame: sandboxed and data: documents have no storage
    if (window.origin === 'null') return
    localStorage.setItem('lowcode-config', JSON.stringify({ locale }))
  }, locale)
  await page.goto(`/?runtime=${runtime}`)
  const element = await page.waitForSelector(
    'iframe.lc-simulator-content-frame',
  )
  const frame = await element.contentFrame()
  if (!frame) throw new Error('No simulator frame')
  await frame.waitForSelector(pageSelector(runtime))
  await page.waitForFunction(
    () => window.LowCodeEngine?.project.currentDocument?.root,
  )
  return frame
}

/** Removes every node of the current page. */
export async function clearPage(page: Page) {
  await page.evaluate(() => {
    const { root } = window.LowCodeEngine.project.currentDocument
    const children: { remove(): void }[] = []
    root.children.forEach((child: { remove(): void }) => children.push(child))
    for (const child of children) child.remove()
  })
}

/** Inserts a node at the end of the current page. */
export function insert(page: Page, schema: object) {
  return page.evaluate((schema) => {
    const doc = window.LowCodeEngine.project.currentDocument
    doc.insertNode(doc.root, schema)
  }, schema)
}

/** Shows a panel of the designer skeleton. */
export function showPanel(page: Page, name: string) {
  return page.evaluate(
    (name) => window.LowCodeEngine.skeleton.showPanel(name),
    name,
  )
}

/** The nodes of a component in the page: parent and size on the canvas. */
export function nodesOf(page: Page, name: string) {
  return page.evaluate((name) => {
    const nodes: any[] = []
    window.LowCodeEngine.project.currentDocument.nodesMap.forEach(
      (node: any) => {
        if (node.componentName === name) nodes.push(node)
      },
    )
    return nodes.map((node) => {
      const rect = node.getRect()
      return {
        id: node.id as string,
        parent: node.parent?.componentName as string,
        rect: rect && {
          x: rect.x,
          y: rect.y,
          width: rect.width,
          height: rect.height,
        },
      }
    })
  }, name)
}

/**
 * Drags a component from the components pane onto the page, or onto `target`
 * on its canvas.
 */
export async function drag(page: Page, name: string, target?: Locator) {
  await showPanel(page, 'componentsPane')
  const pane = page.locator('.lowcode-component-panel')
  await pane.getByPlaceholder('搜索组件').fill(name)
  // The results replace the tabs; debounced, they first keep the categories
  // without a match, which push the snippet down
  await expect(pane.locator('.lowcode-component-tabs')).toHaveCount(0)
  await expect(
    pane
      .locator('.lowcode-component-category')
      .filter({ hasNot: page.locator('.snippet') }),
  ).toHaveCount(0)
  await pane.locator(`.snippet[data-id="${name}_0"]`).hover()
  await page.mouse.down()
  const canvas = await page
    .locator('iframe.lc-simulator-content-frame')
    .boundingBox()
  const rect = target && (await target.boundingBox())
  if (!canvas || (target && !rect)) throw new Error('Nowhere to drop')
  const x = rect ? rect.x + rect.width / 2 : canvas.x + canvas.width / 2
  const y = rect ? rect.y + rect.height / 2 : canvas.y + 100
  await page.mouse.move(x, y + 20, { steps: 10 })
  await page.mouse.move(x, y, { steps: 5 })
  await expect(page.locator('.lc-insertion')).toBeVisible()
  await page.mouse.up()
}

/** Clicks a tab of the settings pane, by its text. */
export function settingsTab(page: Page, name: string) {
  return page
    .locator('.lc-settings-main .ant-tabs-tab', { hasText: name })
    .first()
    .click()
}

/** Chinese characters. */
export const CJK = /[一-鿿]/

/** Visible texts, titles, placeholders and labels of the elements. */
async function chineseTexts(locator: Locator) {
  await expect(locator.first()).toBeVisible()
  const texts = await locator.evaluateAll((elements) =>
    elements.flatMap((element) => {
      const labelled = [
        element,
        ...element.querySelectorAll('[title], [placeholder], [aria-label]'),
      ]
      return [
        (element as HTMLElement).innerText,
        ...labelled.flatMap((item) =>
          ['title', 'placeholder', 'aria-label'].map(
            (name) => item.getAttribute(name) ?? '',
          ),
        ),
      ]
    }),
  )
  return texts
    .flatMap((text) => text.split('\n'))
    .filter((text) => CJK.test(text))
}

/** Expects no Chinese in the texts of the elements. */
export async function expectNoChinese(locator: Locator) {
  expect(await chineseTexts(locator)).toEqual([])
}

/** Tooltips of a designer: antd's and the engine's own. */
export const TOOLTIP = '.ant-tooltip:visible, .lc-tip:visible'

/** Texts of the tooltips shown by hovering each of `targets`. */
export async function hoverTooltips(page: Page, targets: Locator) {
  const tips: string[] = []
  for (const target of await targets.all()) {
    await page.mouse.move(0, 0)
    await expect(page.locator(TOOLTIP)).toHaveCount(0)
    await target.hover()
    // Not every target has a tooltip
    await page
      .locator(TOOLTIP)
      .first()
      .waitFor({ timeout: 2000 })
      .catch(() => {})
    tips.push(...(await page.locator(TOOLTIP).allInnerTexts()))
  }
  await page.mouse.move(0, 0)
  return tips
}

/** A button of the top bar, by its text. */
export function topButton(page: Page, text: string) {
  return page.locator('.lc-top-area button', { hasText: text })
}

/**
 * The text of the file the code generator dialog shows (Monaco renders only
 * some lines).
 */
export const shownCode = (page: Page): Promise<string | undefined> =>
  page.evaluate(() =>
    window.monaco?.editor
      .getEditors()
      .find((editor: { getDomNode(): HTMLElement | null }) =>
        editor.getDomNode()?.closest('.lowcode-code-generator'),
      )
      ?.getValue(),
  )

/** A file of the code generator dialog, from its editor. */
export async function generatedFile(page: Page, path: string) {
  await page
    .locator('.lowcode-code-generator-files li', { hasText: path })
    .click()
  await expect.poll(() => shownCode(page)).toBeTruthy()
  return (await shownCode(page)) as string
}

/** Dialogs of the designer (antd). */
export const DIALOG = '.ant-modal'

/** A button of an open dialog, by its text. */
export function dialogButton(page: Page, text: string) {
  return page.locator(
    '.ant-modal-footer button, .ant-modal-confirm-btns button',
    { hasText: text },
  )
}

declare global {
  interface Window {
    // The engine's and Monaco's global APIs, the Vue canvas' Vue
    LowCodeEngine: any
    monaco: any
    Vue?: { version: string }
  }
}
