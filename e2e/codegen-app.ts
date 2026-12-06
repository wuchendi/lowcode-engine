import type { Page } from '@playwright/test'
import type { Runtime } from './designer'
import { expect, insert, pageSelector } from './designer'
import {
  checkCrudTable,
  checkDetailPage,
  checkIndependentCrudTables,
  checkLoginForm,
  checkResultPage,
  checkSearchForm,
  clickPreset,
  ROWS,
} from './preset-blocks'

/** What the generated page has besides the sample. */
interface Addition {
  /** Adds it at the end of the page in the designer (codegen.spec.ts). */
  add(page: Page): Promise<void>
  /** Checks it in the running app (codegen-app.spec.ts). */
  check(page: Page, runtime: Runtime): Promise<void>
}

const icon = { componentName: 'Icon', props: { type: 'SearchOutlined' } }

const icons: Addition = {
  async add(page) {
    await insert(page, icon)
    await insert(page, {
      componentName: 'Button',
      props: { icon: { type: 'JSSlot', value: [icon] } },
      children: 'Button with an icon',
    })
  },
  async check(page) {
    const icon = page.locator('svg[data-icon="search"]')
    await expect(icon).toHaveCount(2)
    await expect(
      page.locator('button', { hasText: 'Button with an icon' }).locator(icon),
    ).toBeVisible()
    await expect(
      page.locator('.anticon:not(button *)').locator(icon),
    ).toBeVisible()
  },
}

const INSERTED = [
  'searchForm',
  'crudTable',
  'crudTable',
  'detailPage',
  'loginForm',
  'resultPage',
]

/** The preset blocks, the CRUD table twice: the last nodes of the page. */
const presets: Addition = {
  async add(page) {
    for (const id of INSERTED) await clickPreset(page, id)
  },
  async check(page, runtime) {
    const [search, table, otherTable, detail, login, result] = INSERTED.map(
      (_, i) =>
        page.locator(`${pageSelector(runtime)} > *`).nth(i - INSERTED.length),
    )
    await checkIndependentCrudTables(table, otherTable)
    // The rows as they were
    await page.reload()
    await checkCrudTable(table)
    await expect(otherTable.locator(ROWS).first()).toContainText('张伟')
    await checkCrudTable(otherTable)
    await checkSearchForm(search)
    await checkDetailPage(detail)
    await checkLoginForm(login)
    await checkResultPage(result)
  },
}

/** What e2e/codegen-app.sh adds to the sample of each runtime. */
export const ADDITIONS: Record<Runtime, Addition[]> = {
  vue2: [presets],
  vue3: [presets],
  react: [icons, presets],
}
