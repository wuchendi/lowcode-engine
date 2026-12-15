import type { Locator, Page } from '@playwright/test'
import { expect, showPanel } from './designer'

/** The presets of the blocks pane: id and titles. */
export const PRESETS = [
  ['searchForm', '查询表单', 'Search form'],
  ['crudTable', '增删改查表格', 'CRUD table'],
  ['detailPage', '详情页', 'Detail page'],
  ['loginForm', '登录表单', 'Login form'],
  ['resultPage', '结果页', 'Result page'],
]

export const presetItem = (page: Page, id: string) =>
  page.locator(
    `.lowcode-blocks-presets .lowcode-blocks-item[data-preset-id="${id}"]`,
  )

/** What the page consists of: its topmost nodes and its code. */
export function pageState(page: Page) {
  return page.evaluate(() => {
    const root = window.lowcodeEngine.project.currentDocument.exportSchema()
    return {
      nodes: (root.children ?? []).length as number,
      code: (root.meta?.originCode ?? '') as string,
      methods: Object.keys(root.methods ?? {}),
    }
  })
}

/** Inserts a preset by a click. */
export async function clickPreset(page: Page, id: string) {
  const { nodes } = await pageState(page)
  await showPanel(page, 'blocksPane')
  await presetItem(page, id).click()
  await expect.poll(async () => (await pageState(page)).nodes).toBe(nodes + 1)
}

/** A page or a part of it. */
type Scope = Page | Locator

/** A button by its text; antd puts a space between two Chinese characters. */
export const button = (scope: Scope, text: string) =>
  scope
    .getByRole('button', {
      name: new RegExp(`^\\s*${[...text].join('\\s?')}\\s*$`),
    })
    .filter({ visible: true })

/**
 * Clicks a button of a dialog once it has opened: antd's dialog zooms in,
 * and a button that grows under the pointer gets no click.
 */
export async function clickInDialog(dialog: Locator, text: string) {
  await expect(dialog).not.toHaveClass(/ant-zoom-/)
  await button(dialog, text).click()
}

const FORM_ITEM = '.ant-form-item, .el-form-item'
export const ROWS =
  '.ant-table-tbody tr.ant-table-row, .el-table__body tr.el-table__row'
export const DIALOG = '.ant-modal:visible, .el-dialog:visible'
const CONFIRM =
  '.ant-popconfirm:visible, .el-popper:visible, .el-popover:visible'
const OPTIONS =
  '.ant-select-item-option:visible, .el-select-dropdown__item:visible'

export const field = (scope: Scope, label: string) =>
  scope.locator(FORM_ITEM).filter({ hasText: label })

export async function choose(item: Locator, option: string) {
  const page = item.page()
  await item.locator('.ant-select, .el-select').click()
  await page.locator(OPTIONS).filter({ hasText: option }).click()
  await expect(page.locator(OPTIONS)).toHaveCount(0)
}

const confirmDelete = (page: Page) =>
  button(page.locator(CONFIRM), '确定').click()

/** Searches and resets. */
export async function checkSearchForm(block: Locator) {
  const searched = block.getByText('查询条件')
  await expect(button(block, '查询')).toBeVisible()
  await expect(searched).toHaveCount(0)
  await field(block, '名称').locator('input').fill('键盘')
  await choose(field(block, '状态'), '启用')
  await button(block, '查询').click()
  await expect(searched).toBeVisible()
  await expect(block).toContainText('名称：键盘')
  await expect(block).toContainText('编号：全部')
  await expect(block).toContainText('状态：启用')

  await button(block, '重置').click()
  await expect(searched).toHaveCount(0)
  await expect(field(block, '名称').locator('input')).toHaveValue('')
  await button(block, '查询').click()
  await expect(block).toContainText('状态：全部')
}

/** Pages, searches, adds, edits and deletes rows. */
export async function checkCrudTable(block: Locator) {
  const page = block.page()
  const rows = block.locator(ROWS)
  const dialog = page.locator(DIALOG)
  await expect(rows).toHaveCount(5)
  await expect(rows.first()).toContainText('张伟')

  // Pages
  await block
    .locator('.ant-pagination-item, .el-pager .number')
    .filter({ hasText: '3' })
    .click()
  await expect(rows).toHaveCount(2)
  await expect(rows.first()).toContainText('徐亮')

  // Search, from the first page again
  const keyword = block.getByPlaceholder('按姓名搜索')
  await keyword.fill('王')
  await expect(keyword).toHaveValue('王')
  await button(block, '搜索').click()
  await expect(rows).toHaveCount(1)
  await expect(rows.first()).toContainText('bruno@example.com')
  await button(block, '重置').click()
  await expect(rows).toHaveCount(5)
  await expect(keyword).toHaveValue('')

  // Add: validated, then in the rows
  await button(block, '新增').click()
  await expect(dialog).toBeVisible()
  await clickInDialog(dialog, '保存')
  for (const text of ['请输入姓名', '请输入正确的邮箱', '请选择角色']) {
    await expect(dialog.getByText(text, { exact: true }).last()).toBeVisible()
  }
  await field(dialog, '姓名').locator('input').fill('钱多多')
  await field(dialog, '邮箱').locator('input').fill('nowhere')
  await choose(field(dialog, '角色'), '访客')
  await clickInDialog(dialog, '保存')
  await expect(dialog.getByText('请输入正确的邮箱')).toBeVisible()
  await field(dialog, '邮箱').locator('input').fill('qian@example.com')
  await expect(dialog.getByText('请输入正确的邮箱')).toHaveCount(0)
  await clickInDialog(dialog, '保存')
  await expect(dialog).toHaveCount(0)
  await expect(rows.first()).toContainText('钱多多')
  await expect(rows.first()).toContainText('访客')

  // Edit; a cancelled one changes nothing
  await button(rows.nth(1), '编辑').click()
  const name = field(dialog, '姓名').locator('input')
  await expect(name).toHaveValue('张伟')
  await name.fill('不保存')
  await clickInDialog(dialog, '取消')
  await expect(dialog).toHaveCount(0)
  await expect(rows.nth(1)).toContainText('张伟')
  await button(rows.nth(1), '编辑').click()
  await expect(name).toHaveValue('张伟')
  await name.fill('张伟伟')
  await clickInDialog(dialog, '保存')
  await expect(dialog).toHaveCount(0)
  await expect(rows.nth(1)).toContainText('张伟伟')

  // Delete, confirmed
  await button(rows.first(), '删除').click()
  await button(page.locator(CONFIRM), '取消').click()
  await expect(page.locator(CONFIRM)).toHaveCount(0)
  await expect(rows.first()).toContainText('钱多多')
  await button(rows.first(), '删除').click()
  await confirmDelete(page)
  await expect(rows.first()).toContainText('张伟伟')
  await expect(block).not.toContainText('钱多多')
}

/** Ships the order. */
export async function checkDetailPage(block: Locator) {
  await expect(block).toContainText('alice@example.com')
  await expect(block.locator(ROWS)).toHaveCount(3)
  await expect(block).toContainText('待发货')
  await button(block, '确认发货').click()
  await expect(block).toContainText('订单已发货')
  await expect(block).not.toContainText('待发货')
  await expect(button(block, '确认发货')).toBeDisabled()
}

/** Logs in, validated, and out. */
export async function checkLoginForm(block: Locator) {
  const user = field(block, '用户名').locator('input')
  const password = field(block, '密码').locator('input')
  const checkbox = block.getByRole('checkbox')
  await button(block, '登录').click()
  await expect(block.getByText('请输入用户名')).toBeVisible()
  await expect(block.getByText('请输入密码')).toBeVisible()
  await user.fill('ada')
  await expect(block.getByText('请输入用户名')).toHaveCount(0)
  await expect(password).toHaveAttribute('type', 'password')
  await password.fill('secret')
  await expect(checkbox).toBeChecked()
  await block.getByText('记住我').click()
  await expect(checkbox).not.toBeChecked()

  await button(block, '登录').click()
  await expect(
    block.locator('.ant-btn-loading, .el-button.is-loading'),
  ).toBeVisible()
  await expect(block.getByText('登录成功，欢迎回来：ada')).toBeVisible()
  await button(block, '退出登录').click()
  // Not remembered
  await expect(user).toHaveValue('')
  await expect(password).toHaveValue('')
}

/** Shows the details, then withdraws the request. */
export async function checkResultPage(block: Locator) {
  await button(block, '查看详情').click()
  await expect(block).toContainText('NO.20260001')
  await button(block, '撤回申请').click()
  await expect(block).toContainText('申请已撤回')
  await expect(block).not.toContainText('NO.20260001')
}

/** What one table does leaves the other alone. */
export async function checkIndependentCrudTables(
  first: Locator,
  second: Locator,
) {
  const page = first.page()
  const dialog = page.locator(DIALOG)
  await button(second.locator(ROWS).first(), '删除').click()
  await confirmDelete(page)
  await expect(second.locator(ROWS).first()).toContainText('王芳')
  await expect(first.locator(ROWS).first()).toContainText('张伟')

  await button(first.locator(ROWS).first(), '编辑').click()
  await field(dialog, '姓名').locator('input').fill('第一个')
  await clickInDialog(dialog, '保存')
  await expect(dialog).toHaveCount(0)
  await expect(first.locator(ROWS).first()).toContainText('第一个')

  await second.getByPlaceholder('按姓名搜索').fill('李')
  await button(second, '搜索').click()
  await expect(second.locator(ROWS)).toHaveCount(1)
  await expect(first.locator(ROWS)).toHaveCount(5)
  await expect(first.getByPlaceholder('按姓名搜索')).toHaveValue('')
}
