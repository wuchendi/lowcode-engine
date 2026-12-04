import { test } from '@playwright/test'
import { openDesigner } from './designer'
import { expectSnippetsRender } from './snippets'

for (const vue of [2, 3] as const) {
  test(`renders the snippet of every Vue ${vue} material component`, async ({
    page,
  }) => {
    test.setTimeout(20 * 60_000)
    await expectSnippetsRender(page, {
      open: () => openDesigner(page, vue),
      pageSelector: '.lc-page',
      groups: ['Element 组件', 'Vant 组件', 'Ant Design 组件'],
      min: 200,
    })
  })
}
