import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import type { Page } from '@playwright/test'
import { expect, insert, openDesigner, test } from '../../../e2e/designer'
import {
  closePanes,
  drop,
  field,
  openPane,
  openTab,
  select,
  shot,
} from './steps'

const built = (name: string) =>
  fileURLToPath(
    new URL(`../../../test-results/docs-samples/${name}`, import.meta.url),
  )

/** Adds the plugins of the samples to the running designer. */
async function addPlugins(page: Page, ...names: string[]) {
  await page.addScriptTag({ path: built('plugins/plugins.js') })
  await page.evaluate(async (names) => {
    const { DocsSamples, lowcodeEngine } = window as any
    for (const name of names) {
      await lowcodeEngine.plugins.register(DocsSamples[name])
    }
  }, names)
}

test('page check', async ({ page }) => {
  await openDesigner(page, 'react')
  await addPlugins(page, 'PageCheck', 'PublishGuard')
  await insert(page, { componentName: 'Button', children: '导出' })
  await insert(page, { componentName: 'Image' })
  await page.locator('.lc-top-area').getByText('发布', { exact: true }).click()
  const pane = page.locator('.ant-alert:visible')
  await expect(pane).toHaveCount(2)
  await pane.first().getByRole('button').click()
  await shot(page, 'page-check')

  // The pane follows the page
  await page.evaluate(() => {
    const doc = (window as any).lowcodeEngine.project.currentDocument
    doc.selection.getNodes()[0].remove()
  })
  await expect(pane).toHaveCount(1)
  await page.evaluate(() => {
    const doc = (window as any).lowcodeEngine.project.currentDocument
    doc.root.children.forEach((node: any) => {
      if (node.componentName === 'Image') node.setPropValue('src', '/a.png')
    })
  })
  await expect(page.getByText('没有问题')).toBeVisible()
  await page.evaluate(() =>
    (window as any).lowcodeEngine.workbench.get('pageCheck').hide(),
  )
  await expect(page.getByText('没有问题')).toBeHidden()
  await page.keyboard.press('ControlOrMeta+Shift+k')
  await expect(page.getByText('没有问题')).toBeVisible()
})

test('areas', async ({ page }) => {
  await openDesigner(page, 'react')
  await addPlugins(page, 'Areas')
  await expect(page.locator('[data-name="area-bottom"]')).toContainText(
    'bottom',
  )
  await expect(page.getByText('right', { exact: true })).toHaveCount(2)
  await shot(page, 'areas')
})

test('material', async ({ page }) => {
  await page.route('**/docs-material/**', (route) => {
    const file = built(`material/${route.request().url().split('/').pop()}`)
    return existsSync(file)
      ? route.fulfill({ path: file })
      : route.fulfill({ status: 404 })
  })
  const frame = await openDesigner(page, 'vue3')
  await openPane(page, 'materialsPane')
  const pane = page.locator('.lc-left-float-pane:visible, .lc-panel:visible')
  await pane
    .locator('input')
    .first()
    .fill('http://localhost:5577/docs-material/assets.json')
  await pane.locator('input').first().press('Enter')
  await page.waitForTimeout(1500)
  await shot(page, 'material-pane')
  await closePanes(page)
  await drop(page, 'XPanel', 5)
  await expect(frame.locator('.x-panel')).toBeVisible()
  await expect(field(page, '标题').locator('input')).toHaveValue('基本信息')
  await field(page, '标签').getByText('添加一项').click()
  await expect(frame.locator('.x-panel__tag')).toHaveText(['标签'])
  await field(page, '状态').getByText('警告').click()
  await expect(frame.locator('.x-panel--warning')).toBeVisible()
  await shot(page, 'material-panel')
  await field(page, '右侧内容').locator('.ant-switch').click()
  await expect(frame.locator('.x-panel__extra')).not.toBeEmpty()
  // A text of the canvas is edited in place
  await frame.locator('.x-panel strong').dblclick()
  await page.keyboard.press('ControlOrMeta+a')
  await page.keyboard.type('联系方式')
  await frame.locator('body').click({ position: { x: 700, y: 600 } })
  await expect(frame.locator('.x-panel strong')).toHaveText('联系方式')
  await select(page, 'XPanel')
  await expect(field(page, '标题').locator('input')).toHaveValue('联系方式')
  const nesting = await page.evaluate(() => {
    const doc = (window as any).lowcodeEngine.project.currentDocument
    const panel = doc.selection.getNodes()[0]
    return ['XPanel', 'AButton'].map((componentName) =>
      doc.checkNesting(panel, {
        type: 'nodedata',
        data: { componentName },
      }),
    )
  })
  expect(nesting).toEqual([false, true])
  await openTab(page, '事件')
  await expect(page.locator('.lc-settings-main')).toContainText('组件自带事件')
})

test.describe(() => {
  test.use({ deviceScaleFactor: 2 })

  test('own setter', async ({ page }) => {
    await openDesigner(page, 'react')
    await addPlugins(page, 'Setters')
    await page.evaluate(() => {
      const { material, project } = (window as any).lowcodeEngine
      material.loadIncrementalAssets({
        version: '1.0.0',
        packages: [],
        components: [
          {
            componentName: 'Demo',
            title: '示例',
            configure: {
              props: [
                {
                  name: 'score',
                  title: '评分',
                  setter: { componentName: 'RatingSetter', props: { max: 5 } },
                },
              ],
            },
          },
        ],
      })
      const doc = project.currentDocument
      doc.insertNode(doc.root, { componentName: 'Demo' })
    })
    await page.waitForTimeout(600)
    await select(page, 'Demo')
    await field(page, '评分').locator('.ant-rate-star').nth(3).click()
    expect(
      await page.evaluate(
        () =>
          (
            window as any
          ).lowcodeEngine.project.currentDocument.selection.getNodes()[0].schema
            .props,
      ),
    ).toEqual({ score: 4 })
    await page.screenshot({
      path: fileURLToPath(
        new URL('../public/setters/own.png', import.meta.url),
      ),
      clip: { x: 980, y: 50, width: 300, height: 120 },
    })
  })
})
