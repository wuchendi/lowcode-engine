import type { Page } from '@playwright/test'
import {
  clearPage,
  collectErrors,
  expect,
  insert,
  isVue,
  openDesigner,
  pageSelector,
  test,
} from './designer'
import {
  allSnippets,
  expectLookingChangesNothing,
  insertSnippets,
  lookAtSettings,
  pageNodes,
  pageState,
} from './settings'

test('looking at the settings changes nothing', async ({ page, runtime }) => {
  const errors = collectErrors(page)
  await openDesigner(page, runtime)
  await expectLookingChangesNothing(page)
  expect(errors).toEqual([])
})

/** The components are looked at in that many tests, side by side. */
const PARTS = 6
/** Snippets on a page. */
const PER_PAGE = 12

for (let part = 0; part < PARTS; part++) {
  test(`looking at any component changes nothing, ${part + 1}/${PARTS}`, async ({
    page,
    runtime,
  }) => {
    await openDesigner(page, runtime)
    const snippets = await allSnippets(page)
    expect(snippets.length).toBeGreaterThan(isVue(runtime) ? 250 : 100)
    const own = snippets.filter((_, i) => i % PARTS === part)
    for (let i = 0; i < own.length; i += PER_PAGE) {
      const onPage = own.slice(i, i + PER_PAGE)
      await openDesigner(page, runtime)
      await insertSnippets(page, onPage)
      const seen = await expectLookingChangesNothing(page)
      for (const { name } of onPage) expect(seen).toContain(name)
    }
  })
}

const selected = (page: Page) =>
  page.evaluate(
    () =>
      window.LowCodeEngine.project.currentDocument.selection
        .selected as string[],
  )

test('clicking components on the canvas changes nothing', async ({
  page,
  runtime,
}) => {
  const frame = await openDesigner(page, runtime)
  const names = {
    react: ['Button', 'Input', 'Switch', 'Checkbox', 'Alert', 'Tag', 'h2'],
    vue2: ['AButton', 'ElInput', 'VanSwitch', 'ElCheckbox', 'ElAlert', 'h2'],
    vue3: ['AButton', 'ElInput', 'VanSwitch', 'ElCheckbox', 'ElAlert', 'h2'],
  }[runtime]
  const snippets = await allSnippets(page)
  await clearPage(page)
  for (const name of names) {
    const snippet = snippets.find((item) => item.name === name)
    if (!snippet) throw new Error(`No snippet of ${name}`)
    await insert(page, {
      componentName: 'div',
      props: { className: `e2e-${name}`, style: { padding: '4px' } },
      children: [snippet.schema],
    })
  }
  const root = frame.locator(pageSelector(runtime))
  await expect(root.locator('.e2e-h2 h2')).toBeVisible()
  await page.waitForTimeout(1200)
  await page.evaluate(() =>
    window.LowCodeEngine.project.currentDocument.history.savePoint(),
  )
  const before = await pageState(page)
  const nodes = await pageNodes(page)
  for (const name of names) {
    const node = nodes.find((item) => item.name === name)
    if (!node) throw new Error(`${name} was not inserted`)
    await root.locator(`.e2e-${name} > *`).first().click()
    await expect
      .poll(() => selected(page), { message: name })
      .toEqual([node.id])
    await lookAtSettings(page, node.id, false)
    expect(await pageState(page), name).toEqual(before)
  }
  await page.waitForTimeout(1200)
  expect(await pageState(page)).toEqual(before)
})

test('one undo reverts an edit, another node selected since', async ({
  page,
  runtime,
}) => {
  const frame = await openDesigner(page, runtime)
  await clearPage(page)
  await insert(page, { componentName: 'h2', props: { children: 'Before' } })
  const button = isVue(runtime) ? 'VanButton' : 'Button'
  const snippet = (await allSnippets(page)).find(({ name }) => name === button)
  await insert(page, snippet!.schema)
  const root = frame.locator(pageSelector(runtime))
  const title = root.locator('h2')
  await expect(title).toHaveText('Before')
  await title.click()
  const input = page.locator('.lc-settings-main input[value="Before"]')
  await expect(input).toBeVisible()
  // the history merges the changes of one second into one step
  await page.waitForTimeout(1200)
  const before = await pageState(page)

  await input.fill('After')
  await expect(title).toHaveText('After')
  await page.waitForTimeout(1200)
  const after = await pageState(page)

  const nodes = await pageNodes(page)
  const id = nodes.find(({ name }) => name === button)!.id
  await root.locator('button').click()
  await expect.poll(() => selected(page)).toEqual([id])
  await lookAtSettings(page, id, false)
  await page.waitForTimeout(1200)
  expect(await pageState(page)).toEqual(after)

  const go = (method: 'back' | 'forward') =>
    page.evaluate(
      (method) =>
        window.LowCodeEngine.project.currentDocument.history[method](),
      method,
    )
  await go('back')
  await expect(title).toHaveText('Before')
  // nothing the canvas or the settings do afterwards takes the redo away
  await page.waitForTimeout(1200)
  expect((await pageState(page)).schema).toEqual(before.schema)
  await go('forward')
  await expect(title).toHaveText('After')
  expect((await pageState(page)).schema).toEqual(after.schema)
})
