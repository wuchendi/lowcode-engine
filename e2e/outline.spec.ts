import type { Page } from '@playwright/test'
import { collectErrors, expect, openDesigner, test } from './designer'

const ROW = '.lc-outline-tree .ant-tree-treenode:not([aria-hidden])'

/** Opens the outline pane. */
async function openOutline(page: Page) {
  await page.locator('.lc-left-area .lc-dock').first().click()
  await expect(page.locator(ROW).first()).toBeVisible()
}

/** The row of a node, by its id. */
function row(page: Page, id: string) {
  return page.locator(ROW, { has: page.locator(`[data-id="${id}"]`) })
}

/** The ids and names of the page's children. */
function children(page: Page) {
  return page.evaluate(() => {
    const { root } = window.LowCodeEngine.project.currentDocument
    const list: { id: string; componentName: string }[] = []
    root.children.forEach((child: { id: string; componentName: string }) =>
      list.push({ id: child.id, componentName: child.componentName }),
    )
    return list
  })
}

test.describe('React outline', { tag: '@react' }, () => {
  test('lists the nodes and selects one on click', async ({
    page,
    runtime,
  }) => {
    const errors = collectErrors(page)
    await openDesigner(page, runtime)
    await openOutline(page)
    const nodes = await children(page)
    await expect(page.locator(ROW)).toHaveCount(nodes.length + 1)

    const last = nodes[nodes.length - 1]
    await row(page, last.id).click()
    await expect
      .poll(() =>
        page.evaluate(() =>
          window.LowCodeEngine.project.currentDocument.selection.selected.join(),
        ),
      )
      .toBe(last.id)
    await expect(row(page, last.id)).toHaveClass(/ant-tree-treenode-selected/)
    expect(errors).toEqual([])
  })

  test('hides and shows a node from its row', async ({ page, runtime }) => {
    await openDesigner(page, runtime)
    await openOutline(page)
    const [first] = await children(page)
    const target = row(page, first.id)
    const hidden = () =>
      page.evaluate(
        (id) =>
          !window.LowCodeEngine.project.currentDocument.getNodeById(id).visible,
        first.id,
      )

    await target.hover()
    await target.locator('.tree-node-hide-btn').click()
    await expect.poll(hidden).toBe(true)
    await expect(target).toHaveClass(/\bhidden\b/)

    await target.locator('.tree-node-hide-btn').click()
    await expect.poll(hidden).toBe(false)
    await expect(target).not.toHaveClass(/\bhidden\b/)
  })

  test('moves a node by dragging its row', async ({ page, runtime }) => {
    const errors = collectErrors(page)
    await openDesigner(page, runtime)
    await openOutline(page)
    const before = await children(page)
    expect(before.length).toBeGreaterThan(1)
    const first = before[0]
    const last = before[before.length - 1]

    const from = await row(page, last.id)
      .locator('.tree-node-title')
      .boundingBox()
    const to = await row(page, first.id)
      .locator('.tree-node-title')
      .boundingBox()
    if (!from || !to) throw new Error('No rows')
    await page.mouse.move(from.x + 20, from.y + from.height / 2)
    await page.mouse.down()
    await page.mouse.move(from.x + 30, from.y + from.height / 2 - 6, {
      steps: 5,
    })
    // the upper part of the first row: before it
    await page.mouse.move(to.x + 30, to.y + 3, { steps: 10 })
    await expect(page.locator('.lc-outline-tree .insertion')).toBeVisible()
    await page.mouse.up()

    await expect
      .poll(async () => (await children(page)).map((node) => node.id))
      .toEqual([last.id, ...before.slice(0, -1).map((node) => node.id)])
    await expect(page.locator('.lc-outline-tree .insertion')).toHaveCount(0)
    expect(errors).toEqual([])
  })
})
