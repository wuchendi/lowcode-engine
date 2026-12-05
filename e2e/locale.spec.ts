import type { Locator, Page } from '@playwright/test'
import type { Runtime } from './designer'
import {
  clearPage,
  DIALOG,
  expect,
  insert,
  openDesigner,
  showPanel,
  test,
  textNode,
} from './designer'

/**
 * The designer in English shows no Chinese in its own UI. Product copy stays
 * Chinese and is left out by scoping each check to a plugin's container:
 * material titles, component names, the sample page in the canvas and its
 * i18n data.
 */

const CJK = /[一-鿿]/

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

async function expectNoChinese(locator: Locator) {
  expect(await chineseTexts(locator)).toEqual([])
}

/** Tooltips of a designer: antd's and the engine's own. */
const TOOLTIP = '.ant-tooltip:visible, .lc-tip:visible'

/** Texts of the tooltips shown by hovering each of `targets`. */
async function hoverTooltips(page: Page, targets: Locator) {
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

/** A panel of the skeleton showing `content`. */
function panel(page: Page, content: string) {
  return page.locator('.lc-titled-panel', { has: page.locator(content) })
}

/** Inserts a component with an array of objects prop and selects it. */
async function selectNode(page: Page, runtime: Runtime) {
  await clearPage(page)
  const node = textNode(runtime, 'Text')
  // No material has an array setter: add one to the component's props, and a
  // documentation link (the essentials add its field, React metas have none)
  await page.evaluate((componentName) => {
    const { material } = window.LowCodeEngine
    material.registerMetadataTransducer(
      (metadata: any) => {
        if (metadata.componentName !== componentName) return metadata
        const group = metadata.configure.combined.find(
          (item: { name: string }) => item.name === '#props',
        )
        metadata.docUrl ||= 'https://docs.example.test/'
        group.items = group.items.filter(
          (item: { name: string }) => item.name !== 'docUrl',
        )
        if (!group.items.some((item: any) => item.name === 'items')) {
          group.items.push({
            name: 'items',
            title: 'Items',
            setter: {
              componentName: 'ArraySetter',
              props: {
                mode: 'popup',
                itemSetter: {
                  componentName: 'ObjectSetter',
                  props: {
                    config: {
                      items: [
                        {
                          name: 'label',
                          title: 'Label',
                          setter: 'StringSetter',
                          isRequired: true,
                        },
                        {
                          name: 'value',
                          title: 'Value',
                          setter: 'StringSetter',
                        },
                      ],
                    },
                  },
                },
              },
            },
          })
        }
        return metadata
      },
      1,
      'locale-spec-items',
    )
    material.getComponentMeta(componentName).refreshMetadata()
  }, node.componentName)
  await insert(page, {
    ...node,
    props: { ...node.props, items: [{ label: 'a', value: '1' }] },
  })
  await page.evaluate(() =>
    window.LowCodeEngine.project.currentDocument.root.children.get(0).select(),
  )
}

function settingsTab(page: Page, name: string) {
  return page
    .locator('.lc-settings-main .ant-tabs-tab', { hasText: name })
    .first()
    .click()
}

test.describe('the designer in English', () => {
  test.beforeEach(async ({ page, runtime }) => {
    await openDesigner(page, runtime, 'en-US')
  })

  test('the data source pane', async ({ page }) => {
    await clearPage(page)
    await showPanel(page, 'dataSourcePane')
    const pane = panel(page, '.lowcode-plugin-datasource-pane-container')
    const detail = page.locator('.lowcode-plugin-datasource-pane-detail')
    await expectNoChinese(pane)

    // The create form
    await pane.getByRole('button', { name: 'New' }).hover()
    await page.getByRole('menuitem', { name: 'fetch' }).click()
    await expectNoChinese(detail)
    await detail.getByLabel('Data source ID').fill('users')
    await detail.getByLabel('Request URL').fill('/api/users')
    await detail.getByRole('button', { name: 'Create' }).click()
    await expect(detail).toBeHidden()

    // The list and its operations
    await expect(
      pane.locator('.lowcode-plugin-datasource-pane-list-item'),
    ).toContainText(['users'])
    await expectNoChinese(pane)

    // Import
    await pane.getByRole('button', { name: 'Import' }).click()
    await expectNoChinese(detail)
    await detail
      .locator('.lowcode-plugin-datasource-pane-detail-actions button')
      .last()
      .click()
    await expect(detail).toBeHidden()

    // Export
    await pane.getByRole('button', { name: 'Export' }).click()
    await pane
      .locator('.lowcode-plugin-datasource-pane-list-item')
      .getByRole('checkbox')
      .first()
      .check()
    await expectNoChinese(pane)
    await pane.getByRole('button', { name: /^Export 1/ }).click()
    await expectNoChinese(detail)
  })

  test('the source panel', async ({ page }) => {
    await showPanel(page, 'codeEditor')
    const source = panel(page, '.code-editor-pane')
    await expect(source.locator('.monaco-editor').first()).toBeVisible()
    await expectNoChinese(source)
  })

  test('the setters', async ({ page, runtime }) => {
    await selectNode(page, runtime)
    const settings = page.locator('.lc-settings-main')
    await expect(settings.locator('.lc-field').first()).toBeVisible()
    await expectNoChinese(settings)

    // The array setter popup, then the object setter popup of an item
    await settings
      .locator('.lc-field', { hasText: 'Items' })
      .getByRole('button', { name: 'Edit array' })
      .click()
    const popup = page.locator('.lc-ballon')
    await expect(popup).toHaveCount(1)
    await expectNoChinese(popup)
    await popup.locator('.lc-setter-object-row-edit').first().click()
    await expect(popup).toHaveCount(2)
    await expectNoChinese(popup)
    // Closed by a click outside
    await settings.locator('.ant-tabs-tab').first().click()
    await expect(popup).toHaveCount(0)

    // The variable binding dialog of a prop
    await settings.locator('.lc-setter-actions .lc-title').first().click()
    const variableDialog = page.locator(DIALOG, { hasText: 'Variable binding' })
    await expectNoChinese(variableDialog)
    await variableDialog.getByRole('button', { name: 'Cancel' }).click()
    await expect(variableDialog).toBeHidden()

    // The events tab and the event binding dialog
    for (const tab of ['Styles', 'Advanced', 'Events']) {
      await settingsTab(page, tab)
      await expectNoChinese(settings)
    }
    // The event menu shows the event descriptions of the material
    await settings.getByText('Component events').click()
    await page.locator('.event-menu .ant-menu-item').first().click()
    const eventDialog = page.locator(DIALOG, { hasText: 'Event binding' })
    await expectNoChinese(eventDialog)
  })

  test('the essentials', async ({ page, runtime }) => {
    await selectNode(page, runtime)
    const top = page.locator('.lc-top-area')

    // The documentation link of the selected component
    await expectNoChinese(
      page.locator('.lc-settings-main .lc-field', {
        has: page.getByRole('link', { name: 'Documentation' }),
      }),
    )

    // The canvas size select
    await expectNoChinese(top.locator('.lp-simulator-pane'))

    // Undo / redo, each enabled to show its tooltip: a change in a step of
    // its own (the history merges the changes of one second), then undone
    const [undo, redo] = await top
      .locator('.lowcode-plugin-undo-redo button')
      .all()
    await page.waitForTimeout(1200)
    await page.evaluate(() =>
      window.LowCodeEngine.project.currentDocument.selection
        .getNodes()[0]
        .setPropValue('items', []),
    )
    await expect(undo).toBeEnabled()
    await expect.poll(() => hoverTooltips(page, undo)).toEqual(['Undo'])
    await undo.click()
    await expect(redo).toBeEnabled()
    await expect.poll(() => hoverTooltips(page, redo)).toEqual(['Redo'])
  })

  test('the top area and the left dock', async ({ page }) => {
    // The canvas locale select names the languages in their own language
    const top = page.locator(
      '.lc-top-area .engine-actionitem:not(:has(.lowcode-canvas-locale))',
    )
    await expectNoChinese(top)
    const topTips = await hoverTooltips(page, top.locator('button'))
    expect(topTips.filter((tip) => CJK.test(tip))).toEqual([])

    const docks = page.locator('.lc-left-area .lc-dock')
    await expectNoChinese(docks)
    const dockTips = await hoverTooltips(page, docks)
    expect(dockTips.length).toBeGreaterThan(0)
    // The language switch names the target language in it too
    expect(
      dockTips.filter(
        (tip) => CJK.test(tip) && !tip.includes('Change to Simplified Chinese'),
      ),
    ).toEqual([])
  })
})
