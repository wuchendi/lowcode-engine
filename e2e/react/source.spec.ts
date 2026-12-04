import type { Page } from '@playwright/test'
import { expect, test } from '@playwright/test'
import { collectErrors, openReactDesigner as openDesigner } from '../designer'

/** Opens the source panel and replaces the page code. */
async function writeSource(page: Page, code: string) {
  await page.evaluate(() =>
    window.AliLowCodeEngine.skeleton.showPanel('codeEditor'),
  )
  await page.waitForFunction(() =>
    window.monaco?.editor
      .getModels()
      .some((model: { getValue(): string }) =>
        model.getValue().includes('export default function Page'),
      ),
  )
  await page.evaluate((code) => {
    const model = window.monaco.editor
      .getModels()
      .find((m: { getValue(): string }) =>
        m.getValue().includes('export default function Page'),
      )
    model.setValue(code)
  }, code)
  await page
    .locator('.code-editor-pane')
    .getByRole('button', { name: '保存' })
    .click()
}

const source = `import { useEffect, useState } from 'react';

export default function Page(props) {
  const [state, setState] = useState({
    count: 0,
    mounted: 'no',
  });

  useEffect(() => {
    setState({ mounted: 'yes' });
  }, []);

  function increase() {
    setState({ count: state.count + 1 });
  }
}
`

test('edits the page function in the source panel and runs it in the preview', async ({
  page,
  context,
}) => {
  const errors = collectErrors(page)
  await openDesigner(page)
  await writeSource(page, source)

  await expect
    .poll(() =>
      page.evaluate(() => {
        const root =
          window.AliLowCodeEngine.project.currentDocument.exportSchema()
        return {
          state: root.state,
          methods: Object.keys(root.methods ?? {}),
          lifeCycles: Object.keys(root.lifeCycles ?? {}),
          originCode: root.meta?.originCode?.includes('function increase()'),
        }
      }),
    )
    .toEqual({
      state: { count: 0, mounted: 'no' },
      methods: ['increase'],
      lifeCycles: ['componentDidMount'],
      originCode: true,
    })

  // A button showing the state and calling the method
  await page.evaluate(() => {
    const doc = window.AliLowCodeEngine.project.currentDocument
    doc.insertNode(doc.root, {
      componentName: 'Button',
      props: {
        children: {
          type: 'JSExpression',
          value: '`count ${this.state.count} ${this.state.mounted}`',
        },
        onClick: {
          type: 'JSFunction',
          value: 'function () { this.increase() }',
        },
      },
    })
  })
  await page.getByRole('button', { name: '保存到本地' }).click()
  const [preview] = await Promise.all([
    context.waitForEvent('page'),
    page.getByRole('button', { name: '预览' }).click(),
  ])
  const button = preview.getByRole('button', { name: /^count/ })
  await expect(button).toHaveText('count 0 yes')
  await button.click()
  await expect(button).toHaveText('count 1 yes')
  expect(errors).toEqual([])
})

test('refuses JSX in the page function', async ({ page }) => {
  await openDesigner(page)
  await writeSource(
    page,
    'export default function Page() {\n  return <div />\n}\n',
  )
  await expect(page.locator('.ant-message')).toContainText('保存失败')
  await expect(page.locator('.ant-message')).toContainText('JSX')
})
