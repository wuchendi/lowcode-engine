import { isVue, openDesigner, pageSelector, test } from './designer'
import { expectSnippetsRender } from './snippets'

test('renders the snippet of every material component', async ({
  page,
  runtime,
}) => {
  const vue = isVue(runtime)
  test.setTimeout((vue ? 20 : 10) * 60_000)
  await expectSnippetsRender(page, {
    open: () => openDesigner(page, runtime),
    pageSelector: pageSelector(runtime),
    groups: vue
      ? ['Element 组件', 'Vant 组件', 'Ant Design 组件']
      : ['Ant Design 组件'],
    min: vue ? 200 : 90,
  })
})
