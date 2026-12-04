import { test } from '@playwright/test'
import { openReactDesigner } from '../designer'
import { expectSnippetsRender } from '../snippets'

test('renders the snippet of every antd material component', async ({
  page,
}) => {
  test.setTimeout(10 * 60_000)
  await expectSnippetsRender(page, {
    open: () => openReactDesigner(page),
    pageSelector: '.lce-page',
    groups: ['Ant Design 组件'],
    min: 90,
  })
})
