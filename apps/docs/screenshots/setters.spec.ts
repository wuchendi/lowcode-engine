import type { FieldConfig } from '@cdlab996/lowcode-types'
import type { Locator, Page } from '@playwright/test'
import { expect, openDesigner, test } from '../../../e2e/designer'
import * as advanced from '../snippets/materials/advanced'
import * as choice from '../snippets/setters/choice'
import * as code from '../snippets/setters/code'
import * as date from '../snippets/setters/date'
import * as list from '../snippets/setters/list'
import * as style from '../snippets/setters/style'
import * as text from '../snippets/setters/text'
import { field, openTab } from './steps'

test.use({ deviceScaleFactor: 2 })

/** Shows a field for a node of its own, with these props. */
async function open(page: Page, config: FieldConfig, props: object = {}) {
  await openDesigner(page, 'react')
  await page.evaluate(
    ({ config, props }) => {
      const { material, project } = (window as any).lowcodeEngine
      material.loadIncrementalAssets({
        version: '1.0.0',
        packages: [],
        components: [
          {
            componentName: 'SetterDemo',
            title: '示例',
            configure: {
              props: [
                JSON.parse(config, (_, value) =>
                  typeof value === 'string' && value.startsWith('fn:')
                    ? (0, eval)(`(${value.slice(3)})`)
                    : value,
                ),
              ],
            },
          },
        ],
      })
      const doc = project.currentDocument
      doc.insertNode(doc.root, { componentName: 'SetterDemo', props })
    },
    {
      config: JSON.stringify(config, (_, value) =>
        typeof value === 'function' ? `fn:${value}` : value,
      ),
      props,
    },
  )
  await page.waitForTimeout(800)
  await page.evaluate(() => {
    const doc = (window as any).lowcodeEngine.project.currentDocument
    doc.nodesMap.forEach((node: any) => {
      if (node.componentName === 'SetterDemo') node.select()
    })
  })
  const target = field(page, String(config.title)).first()
  await expect(target).toBeVisible()
  return target
}

/** What the page holds for the field. */
const stored = (page: Page, name: string) =>
  page.evaluate((name) => {
    let value: unknown
    const doc = (window as any).lowcodeEngine.project.currentDocument
    doc.nodesMap.forEach((node: any) => {
      if (node.componentName === 'SetterDemo') value = node.getPropValue(name)
    })
    return value
  }, name)

/** An image of the settings pane from the field on, with what it opened. */
async function shot(page: Page, name: string, ...parts: Locator[]) {
  await page.waitForTimeout(500)
  const boxes: { x: number; y: number; width: number; height: number }[] = []
  for (const part of parts) boxes.push((await part.boundingBox())!)
  const left = Math.min(980, ...boxes.map((box) => box.x - 8))
  const top = Math.min(...boxes.map((box) => box.y)) - 8
  const bottom = Math.max(...boxes.map((box) => box.y + box.height)) + 8
  await page.screenshot({
    path: new URL(`../public/setters/${name}.png`, import.meta.url).pathname,
    clip: {
      x: left,
      y: Math.max(0, top),
      width: 1280 - left,
      height: Math.min(760, bottom) - Math.max(0, top),
    },
  })
}

test('text', async ({ page }) => {
  let target = await open(page, text.string)
  await target.locator('input').fill('用户列表')
  expect(await stored(page, 'title')).toBe('用户列表')
  await shot(page, 'string', target)

  target = await open(page, text.textarea)
  await target.locator('textarea').fill('第一行\n第二行')
  expect(await stored(page, 'description')).toBe('第一行\n第二行')
  await shot(page, 'textarea', target)

  target = await open(page, text.number)
  await target.locator('input').fill('240')
  expect(await stored(page, 'width')).toBe(240)
  await target.locator('input').hover()
  await shot(page, 'number', target)

  target = await open(page, text.title)
  await target.locator('.ant-switch').click()
  await target.locator('input').fill('用户')
  expect(await stored(page, 'header')).toBe('用户')
  await shot(page, 'title', target)
  await target.locator('.ant-switch').click()
  expect(await stored(page, 'header')).toBe('')
})

test('i18n', async ({ page }) => {
  const target = await open(page, text.i18n)
  await target.locator('.lc-setter-actions').last().click()
  await page.mouse.move(0, 0)
  await page.locator('.ant-dropdown-menu-item', { hasText: '多语言' }).click()
  await target.locator('.i18n-icon').click()
  await target.getByRole('button', { name: '创建新的多语言文案' }).click()
  await target.locator('.bind-item input').first().fill('提交')
  await target.locator('.bind-item input').last().fill('Submit')
  const value = (await stored(page, 'label')) as Record<string, string>
  expect(value).toMatchObject({
    type: 'i18n',
    'zh-CN': '提交',
    'en-US': 'Submit',
  })
  await shot(page, 'i18n', target, target.locator('.binddata-popup-container'))
})

test('choice', async ({ page }) => {
  let target = await open(page, choice.bool)
  await target.locator('.ant-switch').click()
  expect(await stored(page, 'disabled')).toBe(true)
  await shot(page, 'bool', target)

  target = await open(page, choice.select)
  await target.locator('.ant-select').click()
  const popup = page.locator('.ant-select-dropdown:visible')
  await popup.getByText('中', { exact: true }).click()
  expect(await stored(page, 'size')).toBe('middle')
  await target.locator('.ant-select').click()
  await shot(page, 'select', target, popup)

  target = await open(page, choice.selectMultiple)
  await target.locator('.ant-select').click()
  await popup.getByText('复制').click()
  await popup.getByText('导出 PDF').click()
  expect(await stored(page, 'features')).toEqual(['copy', 'pdf'])
  await shot(page, 'select-multiple', target, popup)

  target = await open(page, choice.selectGroup)
  await target.locator('.ant-select').click()
  await popup.getByText('饼图').click()
  expect(await stored(page, 'chart')).toBe('pie')
  await target.locator('.ant-select').click()
  await shot(page, 'select-group', target, popup)

  target = await open(page, choice.radio)
  await target.getByText('中', { exact: true }).click()
  expect(await stored(page, 'align')).toBe('center')
  await shot(page, 'radio', target)
})

test('color and icon', async ({ page }) => {
  let target = await open(page, choice.color, { color: '#fa541c' })
  await target.locator('input').fill('#52c41a')
  await target.locator('input').press('Enter')
  expect(await stored(page, 'color')).toBe('#52c41a')
  await target.locator('.ant-color-picker-trigger').click()
  await shot(
    page,
    'color',
    target,
    page.locator('.ant-color-picker:visible').last(),
  )

  target = await open(page, choice.icon)
  await target.locator('input').click()
  const icons = page.locator('.lowcode-icon-setter-popup:visible')
  await icons.locator('input').fill('search')
  await shot(page, 'icon', target, icons)
  await icons.locator('li[title="SearchOutlined"]').click()
  expect(await stored(page, 'icon')).toBe('SearchOutlined')

  target = await open(page, choice.iconSlot)
  await target.locator('input').click()
  await icons.locator('input').fill('user')
  await icons.locator('li[title="UserOutlined"]').click()
  expect(await stored(page, 'prefix')).toMatchObject({
    type: 'JSSlot',
    value: [{ componentName: 'Icon', props: { type: 'UserOutlined' } }],
  })
})

test('date', async ({ page }) => {
  const popup = page.locator('.ant-picker-dropdown:visible')
  let target = await open(page, date.date, { birthday: '2026-10-01' })
  await target.locator('input').click()
  await popup.locator('td[title="2026-10-15"]').click()
  expect(await stored(page, 'birthday')).toBe('2026-10-15')
  await target.locator('input').click()
  await shot(page, 'date', target, popup)

  target = await open(page, date.dateTime, { startAt: '2026-10-15 09:30' })
  await target.locator('input').click()
  await shot(page, 'date-time', target, popup)
  expect(await stored(page, 'startAt')).toBe('2026-10-15 09:30')

  target = await open(page, date.year, { year: '2026' })
  await target.locator('input').click()
  await popup.getByText('2027').click()
  expect(await stored(page, 'year')).toBe('2027')
  await shot(page, 'year', target)

  target = await open(page, date.month, { month: '2026-10' })
  await target.locator('input').click()
  await popup.locator('td[title="2026-12"]').click()
  expect(await stored(page, 'month')).toBe('2026-12')
  await shot(page, 'month', target)

  target = await open(page, date.range)
  await target.locator('input').first().click()
  await target.locator('input').first().fill('2026-10-01')
  await target.locator('input').first().press('Enter')
  await target.locator('input').last().fill('2026-10-07')
  await target.locator('input').last().press('Enter')
  expect(await stored(page, 'period')).toEqual(['2026-10-01', '2026-10-07'])
  await shot(page, 'range', target)

  target = await open(page, date.time, { openAt: '09:00' })
  await target.locator('input').click()
  await target.locator('input').fill('09:30')
  await target.locator('input').press('Enter')
  expect(await stored(page, 'openAt')).toBe('09:30')
  await shot(page, 'time', target)
})

test('list', async ({ page }) => {
  let target = await open(page, list.array, { tags: ['热门', '推荐'] })
  await target.getByText('添加一项').click()
  expect(await stored(page, 'tags')).toEqual(['热门', '推荐', '新标签'])
  await shot(page, 'array', target)

  target = await open(page, list.records, {
    columns: [{ title: '姓名', dataIndex: 'name', width: 120 }],
  })
  await target.getByText('添加一项').click()
  expect(await stored(page, 'columns')).toEqual([
    { title: '姓名', dataIndex: 'name', width: 120 },
    { title: '新的列', width: 100 },
  ])
  await target.locator('.lc-setter-object-row-edit').first().click()
  await shot(page, 'records', target, page.locator('.lc-setter-object').last())

  target = await open(page, list.tree, {
    menu: [{ label: '系统', children: [{ label: '用户' }] }],
  })
  await target.locator('.lc-setter-object-row-edit').first().click()
  await shot(page, 'tree', target, page.locator('.lc-setter-object').last())

  target = await open(page, list.object)
  await field(page, '每页条数').locator('input').fill('20')
  await field(page, '显示总数').locator('.ant-switch').click()
  expect(await stored(page, 'pagination')).toEqual({
    pageSize: 20,
    showTotal: true,
  })
  await shot(page, 'object', target)

  target = await open(page, list.json, {
    options: { type: 'bar', data: [1, 2] },
  })
  await shot(page, 'json', target)
  await target.getByRole('button').first().click()
  const dialog = page.locator('.ant-modal:visible')
  await expect(dialog.locator('.view-line').first()).toBeVisible()
  await shot(page, 'json-dialog', dialog)
})

test('style', async ({ page }) => {
  let target = await open(page, style.style, {
    bodyStyle: { fontSize: '14px', textAlign: 'center' },
  })
  await shot(page, 'style', target)

  await openDesigner(page, 'react')
  target = await open(page, style.className)
  await target.locator('input').fill('card')
  await target.locator('input').press('Enter')
  await target.locator('input').fill('wide')
  await target.locator('input').press('Enter')
  expect(await stored(page, 'rootClassName')).toBe('card wide')
  await page.keyboard.press('Escape')
  await shot(page, 'class-name', target)
})

test('code', async ({ page }) => {
  let target = await open(page, code.slot)
  await target.locator('.ant-switch').first().click()
  expect(await stored(page, 'footer')).toMatchObject({
    type: 'JSSlot',
    value: [{ componentName: 'Button' }],
  })
  await shot(page, 'slot', target)

  target = await open(page, code.slotParams)
  await target.locator('.ant-switch').first().click()
  expect(await stored(page, 'renderItem')).toMatchObject({
    type: 'JSSlot',
    params: ['item', 'index'],
  })
  await shot(page, 'slot-params', target)

  target = await open(page, code.fn)
  await target.getByRole('button').first().click()
  const dialog = page.locator('.ant-modal:visible')
  await expect(dialog).toBeVisible()
  await page.locator('.event-list li', { hasText: /^increase$/ }).click()
  await dialog.locator('.ant-btn-primary').last().click()
  expect(await stored(page, 'rowKey')).toMatchObject({ type: 'JSFunction' })
  await shot(page, 'function', target)

  target = await open(page, code.expression)
  await target.locator('input').click()
  await target.locator('input').fill('this.state.count * 2')
  await target.locator('input').blur()
  expect(await stored(page, 'total')).toEqual({
    type: 'JSExpression',
    value: 'this.state.count * 2',
  })
  await shot(page, 'expression', target)

  target = await open(page, code.variable, {
    dataSource: { type: 'JSExpression', value: 'this.state.users' },
  })
  await shot(page, 'variable', target)
})

test('mixed', async ({ page }) => {
  const menu = page.locator('.ant-dropdown:visible')
  let target = await open(page, code.mixed, { width: '50%' })
  await target.locator('.lc-setter-actions').last().click()
  await page.mouse.move(0, 0)
  await expect(page.locator('.ant-tooltip:visible')).toHaveCount(0)
  await shot(page, 'mixed', target, menu)

  target = await open(page, code.mixedCondition)
  await target.locator('.lc-setter-actions').last().click()
  await page.mouse.move(0, 0)
  await menu.getByText('响应式').click()
  expect(await stored(page, 'span')).toEqual({ xs: 24, md: 12 })
  await shot(page, 'mixed-object', target)
})

test('events', async ({ page }) => {
  await openDesigner(page, 'react')
  await page.evaluate(() => {
    const doc = (window as any).lowcodeEngine.project.currentDocument
    doc.nodesMap.forEach((node: any) => {
      if (node.componentName === 'Button') node.select()
    })
  })
  await page.waitForTimeout(600)
  await openTab(page, '事件')
  await shot(
    page,
    'events',
    page.locator('.event-title:visible'),
    page.locator('.event-table:visible'),
  )
})

/** The samples of the pages about metas do what the pages say. */
test('metas', async ({ page }) => {
  const props = () =>
    page.evaluate(() => {
      const doc = (window as any).lowcodeEngine.project.currentDocument
      return doc.exportSchema('save').children.at(-1).props
    })

  // One control, two props
  let target = await open(page, advanced.range)
  await target.locator('input').first().click()
  await target.locator('input').first().fill('2026-10-01')
  await target.locator('input').first().press('Enter')
  await target.locator('input').last().fill('2026-10-07')
  await target.locator('input').last().press('Enter')
  expect(await props()).toEqual({ start: '2026-10-01', end: '2026-10-07' })

  // A change that clears another prop
  target = await open(page, advanced.mode, { mode: 'single', value: 1 })
  await target.getByText('多选').click()
  expect(await props()).toEqual({ mode: 'multiple' })

  // Slot templates
  target = await open(page, {
    name: 'footer',
    title: '页脚',
    setter: {
      componentName: 'SlotSetter',
      initialValue: { type: 'JSSlot', value: [{ componentName: 'Button' }] },
      props: {
        templates: [
          { label: '不显示', value: 'disable' },
          { label: '自定义', value: 'jsslot' },
          {
            label: '确定和取消',
            value: 'okCancel',
            content: {
              value: [
                { componentName: 'Button', children: '取消' },
                { componentName: 'Button', children: '确定' },
              ],
            },
          },
        ],
      },
    },
  })
  const pick = async (text: string) => {
    await target.locator('.ant-select').click()
    await page.locator('.ant-select-dropdown:visible').getByText(text).click()
    await page.waitForTimeout(300)
  }
  await pick('确定和取消')
  expect((await props()).footer.value).toHaveLength(2)
  await pick('自定义')
  expect((await props()).footer.value).toHaveLength(1)
  await pick('不显示')
  expect((await props())?.footer).toBeUndefined()
})

test('initial children', async ({ page }) => {
  await openDesigner(page, 'react')
  const counts = await page.evaluate(
    ([initialChildren, onNodeRemove]) => {
      const { material, project } = (window as any).lowcodeEngine
      material.loadIncrementalAssets({
        version: '1.0.0',
        packages: [],
        components: [
          {
            componentName: 'DemoTabs',
            title: '标签页',
            configure: {
              component: { isContainer: true },
              advanced: {
                initialChildren: JSON.parse(initialChildren),
                callbacks: { onNodeRemove: (0, eval)(`(${onNodeRemove})`) },
              },
            },
          },
        ],
      })
      const doc = project.currentDocument
      const tabs = doc.insertNode(doc.root, { componentName: 'DemoTabs' })
      const counts = [tabs.children.size]
      for (let i = 0; i < 2; i++) {
        tabs.children.get(0).remove()
        counts.push(tabs.children.size)
      }
      return counts
    },
    [
      JSON.stringify(advanced.tabs.advanced!.initialChildren),
      String(advanced.tabs.advanced!.callbacks!.onNodeRemove),
    ],
  )
  // The last tab comes back
  expect(counts).toEqual([2, 1, 1])
})
