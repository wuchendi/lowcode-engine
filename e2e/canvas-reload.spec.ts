import type { Page } from '@playwright/test'
import type { Runtime } from './designer'
import {
  collectErrors,
  expect,
  openDesigner,
  pageSelector,
  showPanel,
  test,
  textNode,
} from './designer'

const PATH = '/second'
const KEPT = 'Kept text'
const EDIT = 'Unsaved edit'
const FRAME = 'iframe.lc-simulator-content-frame'

/** The history merges the changes of one second. */
const HISTORY_GAP = 1200

/** Opens a second page, then edits it as one undoable change. */
async function editSecondPage(page: Page, runtime: Runtime) {
  // A message of the project: the canvas gets them from the designer
  const kept = textNode(runtime, '')
  const prop = Object.keys(kept.props)[0]
  await page.evaluate(
    ({ path, node, text }) => {
      const { project } = window.LowCodeEngine
      const messages = { kept: text }
      project.setI18n({ 'zh-CN': messages, 'en-US': messages })
      project.openDocument({
        componentName: 'Page',
        fileName: path,
        props: {},
        children: [node],
      })
    },
    {
      path: PATH,
      text: KEPT,
      node: {
        ...kept,
        props: { [prop]: { type: 'JSExpression', value: 'this.i18n("kept")' } },
      },
    },
  )
  await expect(canvas(page, runtime)).toContainText(KEPT)
  await page.waitForTimeout(HISTORY_GAP)
  await page.evaluate(
    (schema) => {
      const doc = window.LowCodeEngine.project.currentDocument
      doc.insertNode(doc.root, schema)
    },
    textNode(runtime, EDIT),
  )
  await expect(canvas(page, runtime)).toContainText(EDIT)
  await page.waitForTimeout(HISTORY_GAP)
}

const canvas = (page: Page, runtime: Runtime) =>
  page.frameLocator(FRAME).locator(pageSelector(runtime))

const undoButton = (page: Page) =>
  page.locator('.lowcode-plugin-undo-redo button').first()

/** The designer's project: its documents, the current page and its schema. */
function projectState(page: Page) {
  return page.evaluate(() => {
    const { project } = window.LowCodeEngine
    const current = project.currentDocument
    return {
      documents: project.documents.map((doc: { id: string }) => doc.id),
      current: current.id as string,
      schema: JSON.stringify(current.exportSchema('save')),
    }
  })
}

/** Remembers the canvas frame and its document. */
function markFrame(page: Page) {
  return page.locator(FRAME).evaluate((frame: HTMLIFrameElement) => {
    Object.assign(window, {
      markedFrame: frame,
      markedDocument: frame.contentDocument,
    })
  })
}

/** Whether the canvas frame and its document are the remembered ones. */
function sameFrame(page: Page) {
  return page.locator(FRAME).evaluate((frame: HTMLIFrameElement) => {
    const marked = window as unknown as Record<string, unknown>
    return {
      element: marked.markedFrame === frame,
      document: marked.markedDocument === frame.contentDocument,
    }
  })
}

test('panes and canvas reloads keep the edits, the page and undo', async ({
  page,
  runtime,
}) => {
  const errors = collectErrors(page)
  await openDesigner(page, runtime)
  await editSecondPage(page, runtime)
  const before = await projectState(page)
  expect(before.schema).toContain(EDIT)
  expect(before.documents[0]).not.toBe(before.current)

  const expectKept = async () => {
    await expect(page.locator(FRAME)).toHaveCount(1)
    await expect(canvas(page, runtime)).toContainText(EDIT)
    await expect(canvas(page, runtime)).toContainText(KEPT)
    expect(await projectState(page)).toEqual(before)
    await expect(undoButton(page)).toBeEnabled()
  }

  const float = page.locator('.lc-left-float-pane')
  const fixed = page.locator('.lc-left-fixed-pane')
  const right = page.locator('.lc-right-area')
  const pin = async () => {
    await showPanel(page, 'componentsPane')
    await float.locator('.lc-pane-icon-fix').click()
    await expect(fixed).toBeVisible()
  }
  const unpin = async () => {
    await fixed.locator('.lc-pane-icon-fix').click()
    await expect(fixed).toBeHidden()
  }
  const area = (method: 'hideArea' | 'showArea') =>
    page.evaluate(
      (method) => window.LowCodeEngine.skeleton[method]('rightArea'),
      method,
    )
  const steps: [string, () => Promise<void>][] = [
    ['pin', pin],
    ['unpin', unpin],
    [
      'close the floating pane',
      async () => {
        await showPanel(page, 'componentsPane')
        await float.locator('.lc-pane-icon-close').click()
        await expect(float).toBeHidden()
      },
    ],
    ['pin again', pin],
    [
      'close the pinned pane',
      async () => {
        await fixed.locator('.lc-pane-icon-close').click()
        await expect(fixed).toBeHidden()
      },
    ],
    [
      'hide the right area',
      async () => {
        await area('hideArea')
        await expect(right).toBeHidden()
      },
    ],
    [
      'show the right area',
      async () => {
        await area('showArea')
        await expect(right).toBeVisible()
      },
    ],
  ]
  await markFrame(page)
  for (const [name, step] of steps) {
    await test.step(name, async () => {
      await step()
      await expectKept()
      expect(await sameFrame(page)).toEqual({ element: true, document: true })
    })
  }

  const reloads: [string, () => Promise<void>][] = [
    [
      'reload the frame',
      () =>
        page
          .locator(FRAME)
          .evaluate((frame: HTMLIFrameElement) =>
            frame.contentWindow?.location.reload(),
          ),
    ],
    [
      'detach and reattach the frame',
      () =>
        page.locator('.lc-simulator').evaluate((simulator) => {
          const parent = simulator.parentNode
          simulator.remove()
          parent?.appendChild(simulator)
        }),
    ],
  ]
  for (const [name, reload] of reloads) {
    await test.step(name, async () => {
      await markFrame(page)
      await reload()
      await expect
        .poll(async () => (await sameFrame(page)).document)
        .toBe(false)
      await expectKept()
    })
  }

  await test.step('undo', async () => {
    await undoButton(page).click()
    await expect(canvas(page, runtime)).not.toContainText(EDIT)
    await expect(canvas(page, runtime)).toContainText(KEPT)
    const after = await projectState(page)
    expect(after.schema).not.toContain(EDIT)
    expect(after).toMatchObject({
      documents: before.documents,
      current: before.current,
    })
  })

  await test.step('select in the reloaded canvas', async () => {
    await page.frameLocator(FRAME).getByText(KEPT).first().click()
    await expect
      .poll(() =>
        page.evaluate(() =>
          window.LowCodeEngine.project.currentDocument.selection
            .getNodes()
            .map((node: { componentName: string }) => node.componentName),
        ),
      )
      .toEqual([textNode(runtime, KEPT).componentName])
    await expect(page.locator('.lc-borders-selecting')).toBeVisible()
  })
  expect(errors).toEqual([])
})
