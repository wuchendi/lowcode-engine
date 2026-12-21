import type { Locator, Page } from '@playwright/test'
import { expect, openDesigner, showPanel, test } from './designer'

const VIEWPORTS = [
  { width: 1024, height: 768 },
  { width: 1440, height: 900 },
]

/** Tolerance (px) of a dragged width */
const TOLERANCE = 4

/** Minimum width (px) of the center pane (workbench `CENTER_MIN_SIZE`) */
const CENTER_MIN_WIDTH = 320

const SPLITTER_BAR = '.lc-workbench-splitter > .ant-splitter-bar'

const width = async (locator: Locator) =>
  (await locator.boundingBox())?.width ?? 0

/** Drags an element horizontally by `dx` in small steps. */
async function dragBy(page: Page, locator: Locator, dx: number) {
  const box = await locator.boundingBox()
  if (!box) throw new Error('Nothing to drag')
  const x = box.x + box.width / 2
  const y = box.y + box.height / 2
  await page.mouse.move(x, y)
  await page.mouse.down()
  await page.mouse.move(x + dx, y, { steps: 10 })
  await page.mouse.up()
}

const TOP_BAR = [
  'logo',
  'runtimeSwitch',
  'SimulatorResizePane',
  'canvasLocale',
  'undoRedo',
  'codeGenerator',
  'saveProject',
  'exportProject',
  'importProject',
  'resetProject',
  'previewProject',
]

/** Visible elements of the top bar that leave the viewport. */
function topAreaOverflow(page: Page) {
  return page.evaluate(() => {
    const outside: string[] = []
    for (const el of document.querySelectorAll(
      '.lc-top-area, .lc-top-area *',
    )) {
      const rect = el.getBoundingClientRect()
      if (rect.width === 0 || rect.height === 0) continue
      if (!el.checkVisibility({ visibilityProperty: true })) continue
      if (rect.left < -0.5 || rect.right > window.innerWidth + 0.5) {
        outside.push(
          `${el.tagName}.${el.className}: ${rect.left}-${rect.right}`,
        )
      }
    }
    return outside
  })
}

for (const viewport of VIEWPORTS) {
  test.describe(`workbench layout at ${viewport.width}x${viewport.height}`, () => {
    test.use({ viewport })

    test('every top bar action is in the bar or in the more menu', async ({
      page,
      runtime,
    }) => {
      await openDesigner(page, runtime, 'en-US')
      const bar = page.locator('.lc-top-area > .lc-top-area-item')
      await expect(bar.first()).toBeVisible()
      expect(await topAreaOverflow(page)).toEqual([])

      const inBar = await bar.evaluateAll((slots) =>
        slots.map((slot) => (slot as HTMLElement).dataset.name),
      )
      for (const slot of await bar.all()) await expect(slot).toBeVisible()
      let inMenu: (string | undefined)[] = []
      const more = page.locator('.lc-top-area-more')
      if (inBar.length < TOP_BAR.length) {
        await expect(more).toBeVisible()
        await more.click()
        const menu = page.locator('.lc-top-area-menu > .lc-top-area-item')
        await expect(menu.first()).toBeVisible()
        inMenu = await menu.evaluateAll((slots) =>
          slots.map((slot) => (slot as HTMLElement).dataset.name),
        )
        for (const slot of await menu.all()) await expect(slot).toBeVisible()
        expect(await topAreaOverflow(page)).toEqual([])
      } else {
        await expect(more).toHaveCount(0)
      }
      expect([...inBar, ...inMenu].sort()).toEqual([...TOP_BAR].sort())

      if (viewport.width === 1440) {
        const preview = page
          .locator('.lc-top-area button, .lc-top-area-menu button')
          .filter({ hasText: 'Preview' })
        await expect(preview).toBeVisible()
      }
    })

    test('resizes the right area and restores its width', async ({
      page,
      runtime,
    }) => {
      await openDesigner(page, runtime)
      const right = page.locator('.lc-right-area')
      const canvas = page.locator('.lc-simulator')
      const frame = page.locator('.lc-simulator-content-frame')
      const rightBefore = await width(right)
      const canvasBefore = await width(canvas)

      await dragBy(page, page.locator(SPLITTER_BAR).last(), -80)
      await expect
        .poll(() => width(right))
        .toBeGreaterThan(rightBefore + 80 - TOLERANCE)
      const rightAfter = await width(right)
      expect(rightAfter).toBeLessThan(rightBefore + 80 + TOLERANCE)
      // The canvas re-lays out to the narrower center pane
      await expect
        .poll(() => width(canvas))
        .toBeLessThan(canvasBefore - 80 + TOLERANCE)
      expect(await width(canvas)).toBeGreaterThan(canvasBefore - 80 - TOLERANCE)
      // The device frame (full width, or a fixed mobile width) still fits
      expect(await width(frame)).toBeLessThanOrEqual(await width(canvas))

      await openDesigner(page, runtime)
      await expect.poll(() => width(right)).toBeCloseTo(rightAfter, 0)
    })

    test('resizes the pinned left pane and opens the float pane at its width', async ({
      page,
      runtime,
    }) => {
      await openDesigner(page, runtime)
      await showPanel(page, 'componentsPane')
      const float = page.locator('.lc-left-float-pane')
      const fixed = page.locator('.lc-left-fixed-pane')
      const content = (pane: Locator) => pane.locator('.lc-panel-body > *')
      await expect(float).toBeVisible()
      await expect(content(float).first()).toBeVisible()

      // Pin
      await float.locator('.lc-pane-icon-fix').click()
      await expect(fixed).toBeVisible()
      await expect(float).toBeHidden()
      await expect(content(fixed).first()).toBeVisible()

      // The center pane keeps its minimum width, which limits the drag at 1024
      const before = await width(fixed)
      const center = await width(page.locator('.lc-workbench-center'))
      const grown = before + Math.min(60, center - CENTER_MIN_WIDTH)
      await dragBy(page, page.locator(SPLITTER_BAR).first(), 60)
      await expect.poll(() => width(fixed)).toBeGreaterThan(grown - TOLERANCE)
      const after = await width(fixed)
      expect(after).toBeLessThan(grown + TOLERANCE)
      expect(after).toBeGreaterThan(before)

      // The pinned status and the width survive a reload
      await openDesigner(page, runtime)
      await showPanel(page, 'componentsPane')
      await expect(fixed).toBeVisible()
      await expect.poll(() => width(fixed)).toBeCloseTo(after, 0)
      await expect(content(fixed).first()).toBeVisible()

      // Unpin: the float pane opens at the stored width
      await fixed.locator('.lc-pane-icon-fix').click()
      await expect(fixed).toBeHidden()
      if (!(await float.isVisible())) await showPanel(page, 'componentsPane')
      await expect(float).toBeVisible()
      await expect.poll(() => width(float)).toBeCloseTo(after, 0)
      await expect(content(float).first()).toBeVisible()
    })

    test('the left area, the canvas and the right area do not overlap', async ({
      page,
      runtime,
    }) => {
      await openDesigner(page, runtime)
      await expectSideBySide(page, viewport.width)
    })
  })
}

/** Boxes of the workbench columns, left to right, within `limit` px. */
async function expectSideBySide(page: Page, limit: number) {
  const boxes = await Promise.all(
    ['.lc-left-area', '.lc-workbench-center', '.lc-right-area'].map(
      async (selector) => {
        const box = await page.locator(selector).boundingBox()
        if (!box) throw new Error(`${selector} is not rendered`)
        return box
      },
    ),
  )
  for (const [i, box] of boxes.entries()) {
    expect(box.x).toBeGreaterThanOrEqual(-0.5)
    expect(box.x + box.width).toBeLessThanOrEqual(limit + 0.5)
    const next = boxes[i + 1]
    if (next) expect(box.x + box.width).toBeLessThanOrEqual(next.x + 0.5)
  }
}

test.describe('workbench layout at 900x768', () => {
  test.use({ viewport: { width: 900, height: 768 } })

  test('scrolls horizontally instead of overlapping', async ({
    page,
    runtime,
  }) => {
    await openDesigner(page, runtime)
    const scroller = page.locator('.lc-workbench-scroller')
    const { scrollWidth, clientWidth } = await scroller.evaluate((el) => ({
      scrollWidth: el.scrollWidth,
      clientWidth: el.clientWidth,
    }))
    expect(clientWidth).toBe(900)
    expect(scrollWidth).toBeGreaterThan(clientWidth)
    await expectSideBySide(page, 1024)
  })
})

test('titled panels cover the settings and open below the canvas', async ({
  page,
  runtime,
}) => {
  await openDesigner(page, runtime)
  await page.evaluate(() => {
    const { workbench } = window.lowcodeEngine
    for (const area of ['right', 'bottom']) {
      workbench
        .add({
          type: 'panel',
          area,
          name: `${area}Panel`,
          title: `${area} title`,
          content: () => `${area} content`,
        })
        .show()
    }
  })
  // Clicking checks that nothing lies over the text and that it is in view
  await page.getByText('right title', { exact: true }).click()
  await page.getByText('right content', { exact: true }).click()
  await page.getByText('bottom title', { exact: true }).click()
  await page.getByText('bottom content', { exact: true }).click()

  const right = await page.locator('.lc-right-area').boundingBox()
  const panel = page.locator('.lc-right-area > .lc-titled-panel')
  expect(await panel.boundingBox()).toEqual(right)
  const bottom = (await page.locator('.lc-bottom-area').boundingBox())!
  expect(bottom.height).toBeGreaterThan(200)
  expect(bottom.y + bottom.height).toBeLessThanOrEqual(900)
  const canvas = (await page.locator('.lc-main-area').boundingBox())!
  expect(canvas.y + canvas.height).toBeLessThanOrEqual(bottom.y + 0.5)
})

test('the top bar shows the width of the canvas as it changes', async ({
  page,
  runtime,
}) => {
  await openDesigner(page, runtime)
  const canvas = page.locator('.lc-simulator-canvas')
  const input = page.locator('.lp-simulator-width-input input')
  const expectCanvasWidth = () =>
    expect
      .poll(async () => {
        const shown = Number(await input.inputValue())
        return (
          shown > 0 && shown === (await canvas.evaluate((el) => el.clientWidth))
        )
      })
      .toBe(true)

  // The device that fills the center pane
  await page.locator('.lp-simulator-pane .ant-segmented-item').first().click()
  await expect.poll(() => width(canvas)).toBeGreaterThan(900)
  await expectCanvasWidth()
  const before = await width(canvas)

  await showPanel(page, 'componentsPane')
  await page.locator('.lc-left-float-pane .lc-pane-icon-fix').click()
  await expect.poll(() => width(canvas)).toBeLessThan(before - 100)
  await expectCanvasWidth()

  await page.locator('.lp-simulator-pane .ant-segmented-item').last().click()
  await expect.poll(() => width(canvas)).toBeLessThan(500)
  await expectCanvasWidth()

  await input.fill('600')
  await input.press('Enter')
  await expect.poll(() => width(canvas)).toBeCloseTo(600, 0)
  await expectCanvasWidth()
})
