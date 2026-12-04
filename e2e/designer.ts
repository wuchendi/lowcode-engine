import type { Frame, Page } from '@playwright/test'

export type VueVersion = 2 | 3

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

/** Opens a designer page in Chinese and waits for its canvas to render. */
async function openCanvas(
  page: Page,
  url: string,
  pageSelector: string,
): Promise<Frame> {
  await page.addInitScript(() =>
    localStorage.setItem('lowcode-config', JSON.stringify({ locale: 'zh-CN' })),
  )
  await page.goto(url)
  const element = await page.waitForSelector(
    'iframe.lc-simulator-content-frame',
  )
  const frame = await element.contentFrame()
  if (!frame) throw new Error('No simulator frame')
  await frame.waitForSelector(pageSelector)
  await page.waitForFunction(
    () => window.LowCodeEngine?.project.currentDocument?.root,
  )
  return frame
}

/** Opens the designer with a Vue runtime. */
export function openDesigner(page: Page, vue: VueVersion): Promise<Frame> {
  return openCanvas(page, `/?runtime=vue${vue}`, '.lc-page')
}

/** Opens the designer with the React runtime. */
export function openReactDesigner(page: Page): Promise<Frame> {
  return openCanvas(page, '/?runtime=react', '.lce-page')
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
    // The engine's and Monaco's global APIs
    LowCodeEngine: any
    monaco: any
  }
}
