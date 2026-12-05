import type { Frame, Page } from '@playwright/test'
import { test as base } from '@playwright/test'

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
  await page.addInitScript(
    (locale) =>
      localStorage.setItem('lowcode-config', JSON.stringify({ locale })),
    locale,
  )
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

/** A button of the top bar, by its text. */
export function topButton(page: Page, text: string) {
  return page.locator('.lc-top-area button', { hasText: text })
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
