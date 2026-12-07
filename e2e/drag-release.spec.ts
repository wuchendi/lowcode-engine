import type { Page } from '@playwright/test'
import type { Runtime } from './designer'
import {
  clearPage,
  collectErrors,
  expect,
  openDesigner,
  pageSelector,
  showPanel,
  test,
} from './designer'
import { presetItem } from './preset-blocks'

interface Point {
  x: number
  y: number
}

const OUTLINE = '.lc-outline-tree'

/** The middle of an element, or `dy` below its top. */
async function pointOf(
  page: Page,
  selector: string,
  dy?: number,
): Promise<Point> {
  const box = await page
    .locator(selector)
    .filter({ visible: true })
    .first()
    .boundingBox()
  if (!box) throw new Error(`${selector} is not visible`)
  return { x: box.x + box.width / 2, y: box.y + (dy ?? box.height / 2) }
}

/** A point of the canvas, over a node of the page. */
async function canvasPoint(page: Page, id: string): Promise<Point> {
  const frame = await page
    .locator('iframe.lc-simulator-content-frame')
    .boundingBox()
  const rect = await page.evaluate((id) => {
    const { x, y, width, height } = window.LowCodeEngine.project.currentDocument
      .getNodeById(id)
      .getRect()
    return { x, y, width, height }
  }, id)
  if (!frame) throw new Error('No canvas')
  // right of what a floating pane covers
  return {
    x: frame.x + rect.x + rect.width - 20,
    y: frame.y + rect.y + rect.height / 2,
  }
}

const schemaOf = (page: Page) =>
  page.evaluate(() =>
    JSON.stringify(window.LowCodeEngine.project.currentDocument.exportSchema()),
  )

const childrenOf = (page: Page) =>
  page.evaluate(() =>
    window.LowCodeEngine.project.currentDocument.root.children.map(
      (child: { id: string }) => child.id,
    ),
  ) as Promise<string[]>

/** Shows a pane of the left area, which floats over the canvas or is pinned. */
async function openPane(page: Page, name: string, pinned: boolean) {
  await showPanel(page, name)
  await expect(
    page.locator(pinned ? '.lc-left-fixed-pane' : '.lc-left-float-pane'),
  ).toBeVisible()
}

/** Opens a page of two paragraphs and a locked box, with a pinned pane. */
async function open(page: Page, runtime: Runtime, pin?: string) {
  await openDesigner(page, runtime)
  if (pin) {
    await openPane(page, pin, false)
    await page.locator('.lc-left-float-pane .lc-pane-icon-fix').click()
    await expect(page.locator('.lc-left-fixed-pane')).toBeVisible()
  }
  const canvas = page.frameLocator('iframe.lc-simulator-content-frame')
  let ids: string[] = []
  // a pane that gets pinned loads the canvas and its page anew, a bit later
  await expect(async () => {
    await expect(canvas.locator(pageSelector(runtime))).toBeVisible()
    await clearPage(page)
    ids = await page.evaluate(() => {
      const doc = window.LowCodeEngine.project.currentDocument
      const texts = ['first', 'second'].map((text) => {
        const props = { children: text, style: { height: '60px' } }
        return doc.insertNode(doc.root, { componentName: 'p', props }).id
      })
      const box = doc.insertNode(doc.root, {
        componentName: 'div',
        props: { style: { height: '120px' }, className: 'locked' },
      })
      box.lock(true)
      return [...texts, box.id]
    })
    if (pin) await page.waitForTimeout(3000)
    await expect(canvas.locator('div.locked')).toBeVisible({ timeout: 5000 })
    expect(await childrenOf(page)).toEqual(ids)
  }).toPass()
  const [first, second, locked] = ids
  return { first, second, locked }
}
type Nodes = Awaited<ReturnType<typeof open>>

interface Source {
  /** The pane it is dragged from. */
  pane: string
  /** The point it is dragged at. */
  at(page: Page, runtime: Runtime, nodes: Nodes): Promise<Point>
}

const row = (id: string) => `${OUTLINE} .tree-node-title[data-id="${id}"]`

const SOURCES: Record<string, Source> = {
  component: {
    pane: 'componentsPane',
    at: async (page, runtime) => {
      const name = runtime === 'react' ? 'Button' : 'VanButton'
      const pane = page.locator('.lowcode-component-panel')
      await pane.getByPlaceholder('搜索组件').fill(name)
      await expect(pane.locator('.lowcode-component-tabs')).toHaveCount(0)
      await expect(
        pane
          .locator('.lowcode-component-category')
          .filter({ hasNot: page.locator('.snippet') }),
      ).toHaveCount(0)
      return pointOf(page, `.snippet[data-id="${name}_0"]`)
    },
  },
  block: {
    pane: 'blocksPane',
    at: async (page) => {
      await expect(presetItem(page, 'resultPage')).toBeVisible()
      return pointOf(
        page,
        '.lowcode-blocks-presets [data-preset-id="resultPage"]',
      )
    },
  },
  'canvas node': {
    pane: 'componentsPane',
    at: (page, _runtime, { second }) => canvasPoint(page, second),
  },
  'outline row': {
    pane: 'outline-master-pane',
    at: async (page, _runtime, { second }) => {
      await expect(
        page.locator(row(second)).filter({ visible: true }),
      ).toBeVisible()
      return pointOf(page, row(second))
    },
  },
}

/** What was dragged is before the first node of the page. */
async function expectFirst(page: Page, { first, second }: Nodes) {
  await expect.poll(async () => (await childrenOf(page)).indexOf(first)).toBe(1)
  // the second node was moved, or something new inserted
  const ids = await childrenOf(page)
  expect(ids).toHaveLength(ids[0] === second ? 3 : 4)
}

const MARKER = '.lc-insertion'
const GHOST = '.lc-ghost-group'

for (const [name, source] of Object.entries(SOURCES)) {
  /** Presses the mouse on the source and drags it over the canvas. */
  async function grab(
    page: Page,
    runtime: Runtime,
    nodes: Nodes,
    pinned: boolean,
  ) {
    await openPane(page, source.pane, pinned)
    const from = await source.at(page, runtime, nodes)
    await page.mouse.move(from.x, from.y)
    await page.mouse.down()
    await page.mouse.move(from.x + 8, from.y + 8, { steps: 4 })
    await expect(page.locator(GHOST)).toBeVisible()
    const { x, y } = await canvasPoint(page, nodes.first)
    // the upper half of the first node: before it
    await page.mouse.move(x, y - 15, { steps: 10 })
    await expect(page.locator(MARKER)).toBeVisible()
    return from
  }

  /** Nothing is dragged and the page is as `before`. */
  async function expectCancelled(page: Page, before: string) {
    await expect(page.locator(GHOST)).toHaveCount(0)
    await expect(page.locator(MARKER)).toHaveCount(0)
    await expect(page.locator(`${OUTLINE} .insertion`)).toHaveCount(0)
    await expect(page.locator('html[class*="lc-cursor"]')).toHaveCount(0)
    expect(
      await page.evaluate(() => window.LowCodeEngine.canvas.dragon.dragging),
    ).toBe(false)
    expect(await schemaOf(page)).toBe(before)
  }

  for (const pinned of [true, false]) {
    test(`${name} released anywhere but on the canvas goes nowhere, ${
      pinned ? 'pinned' : 'floating'
    } pane`, async ({ page, runtime }) => {
      const errors = collectErrors(page)
      const nodes = await open(page, runtime, pinned ? source.pane : undefined)
      const before = await schemaOf(page)
      const drag = (title: string, end: (from: Point) => Promise<void>) =>
        test.step(title, async () => {
          const from = await grab(page, runtime, nodes, pinned)
          await end(from)
          await expectCancelled(page, before)
        })
      const releaseAt = async ({ x, y }: Point) => {
        await page.mouse.move(x, y, { steps: 8 })
        await expect(page.locator(MARKER)).toHaveCount(0)
        await page.mouse.up()
      }

      await drag('top bar', async () =>
        releaseAt(await pointOf(page, '.lc-top-area')),
      )
      await drag('left area', async () =>
        releaseAt(await pointOf(page, '.lc-left-area')),
      )
      // without an open outline, a drag shows one in its place: below its rows
      await drag('settings pane', async () =>
        releaseAt(await pointOf(page, '.lc-right-area')),
      )
      if (pinned) {
        await drag('left pane', async () =>
          releaseAt(await pointOf(page, '.lc-left-fixed-pane', 20)),
        )
        if (!/row|node/.test(name))
          await drag('where it was dragged from', releaseAt)
      }
      await drag('outside the window', async () => {
        const { x } = await canvasPoint(page, nodes.first)
        await page.mouse.move(x, -40, { steps: 8 })
        await page.mouse.up()
        await page.mouse.move(x, 300)
      })
      await drag('Escape', async () => {
        await page.keyboard.press('Escape')
        await expect(page.locator(GHOST)).toHaveCount(0)
        await page.mouse.move(700, 420)
        await page.mouse.up()
      })
      await drag('a locked node', async () => {
        await releaseAt(await canvasPoint(page, nodes.locked))
      })
      await drag('a lost mouse', async () => {
        // a frame the designer does not know gets the mouseup
        await page.evaluate(() => {
          const frame = document.createElement('iframe')
          frame.id = 'lost'
          frame.style.cssText =
            'position:fixed;z-index:9999;right:40px;bottom:40px;width:200px;height:100px;background:#fff'
          document.body.append(frame)
        })
        const lost = await pointOf(page, '#lost')
        await page.mouse.move(lost.x, lost.y)
        await page.mouse.up()
        const back = await canvasPoint(page, nodes.first)
        await page.mouse.move(back.x, back.y - 15, { steps: 4 })
        await expect(page.locator(GHOST)).toHaveCount(0)
        await page.mouse.down()
        await page.mouse.up()
        await page.evaluate(() => document.getElementById('lost')?.remove())
      })

      await drag('a popup over the canvas', async () => {
        const { x, y } = await canvasPoint(page, nodes.first)
        await page.evaluate(
          ({ x, y }) => {
            const popup = document.createElement('div')
            popup.id = 'popup'
            popup.style.cssText = `position:fixed;z-index:9999;left:${x - 100}px;top:${y}px;width:110px;height:200px;background:#fff`
            document.body.append(popup)
          },
          { x, y },
        )
        await releaseAt(await pointOf(page, '#popup'))
        await page.evaluate(() => document.getElementById('popup')?.remove())
      })

      await test.step('the next drag drops', async () => {
        await grab(page, runtime, nodes, pinned)
        await page.mouse.up()
        await expect(page.locator(GHOST)).toHaveCount(0)
        await expectFirst(page, nodes)
      })
      expect(errors).toEqual([])
    })
  }

  test(`${name} released over the outline drops there`, async ({
    page,
    runtime,
  }) => {
    const errors = collectErrors(page)
    const pinned = name === 'outline row'
    const nodes = await open(page, runtime, pinned ? source.pane : undefined)
    await grab(page, runtime, nodes, pinned)
    const target = page.locator(row(nodes.first)).filter({ visible: true })
    await expect(target).toBeVisible()
    const to = await pointOf(page, row(nodes.first), 4)
    await page.mouse.move(to.x, to.y, { steps: 8 })
    await expect(
      page.locator(`${OUTLINE} .insertion`).filter({ visible: true }),
    ).toBeVisible()
    await page.mouse.up()
    await expectFirst(page, nodes)
    await expect(page.locator(GHOST)).toHaveCount(0)
    expect(errors).toEqual([])
  })
}

test('the outline floating over the canvas is not the canvas', async ({
  page,
  runtime,
}) => {
  // the canvas of a phone reaches below the pane too
  await page.setViewportSize({ width: 1024, height: 768 })
  const nodes = await open(page, runtime)
  const before = await schemaOf(page)
  await openPane(page, 'outline-master-pane', false)
  const from = await pointOf(page, row(nodes.second))
  const to = await pointOf(page, row(nodes.first), 4)
  await page.mouse.move(from.x, from.y)
  await page.mouse.down()
  await page.mouse.move(to.x, to.y, { steps: 8 })
  await expect(page.locator(MARKER)).toBeVisible()
  const pane = await page
    .locator('.lc-left-float-pane .lc-outline-filter')
    .boundingBox()
  const canvas = await page
    .locator('iframe.lc-simulator-content-frame')
    .boundingBox()
  if (!pane || !canvas) throw new Error('Not visible')
  const filter = {
    x: pane.x + pane.width - 40,
    y: pane.y + pane.height / 2,
  }
  expect(filter.x).toBeGreaterThan(canvas.x)
  expect(filter.y).toBeGreaterThan(canvas.y)
  await page.mouse.move(filter.x, filter.y, { steps: 8 })
  await expect(page.locator('.lc-left-float-pane')).toBeVisible()
  await expect(page.locator(MARKER)).toHaveCount(0)
  await page.mouse.up()
  await expect(page.locator(GHOST)).toHaveCount(0)
  expect(await schemaOf(page)).toBe(before)
})
