import type { Page } from '@playwright/test'
import {
  collectErrors,
  expect,
  openDesigner,
  showPanel,
  test,
} from './designer'

/** Opens the source panel and replaces the page code. */
async function writeSource(page: Page, code: string) {
  await page.evaluate(() =>
    window.lowcodeEngine.workbench.get('codeEditor').show(),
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

test.describe('React source panel', { tag: '@react' }, () => {
  test('edits the page function in the source panel and runs it in the preview', async ({
    page,
    context,
    runtime,
  }) => {
    const errors = collectErrors(page)
    await openDesigner(page, runtime)
    await writeSource(page, source)

    await expect
      .poll(() =>
        page.evaluate(() => {
          const root =
            window.lowcodeEngine.project.currentDocument.exportSchema()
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
      const doc = window.lowcodeEngine.project.currentDocument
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

  test('refuses JSX in the page function', async ({ page, runtime }) => {
    await openDesigner(page, runtime)
    await writeSource(
      page,
      'export default function Page() {\n  return <div />\n}\n',
    )
    await expect(page.locator('.ant-message')).toContainText('保存失败')
    await expect(page.locator('.ant-message')).toContainText('JSX')
  })

  test('follows a schema import and keeps it when saving', async ({
    page,
    runtime,
  }) => {
    await openDesigner(page, runtime)
    await page.evaluate(() =>
      window.lowcodeEngine.workbench.get('codeEditor').show(),
    )
    await page.waitForFunction(() =>
      window.monaco?.editor
        .getModels()
        .some((model: { getValue(): string }) =>
          model.getValue().includes('export default function Page'),
        ),
    )

    // What the schema panel does: import an edited schema
    await page.evaluate(() => {
      const doc = window.lowcodeEngine.project.currentDocument
      const schema = doc.exportSchema()
      doc.importSchema({
        ...schema,
        css: '.outside { color: red; }',
        meta: {
          ...schema.meta,
          originCode:
            'export default function Page(props) {\n  function fromOutside() {}\n}\n',
        },
        children: [
          ...(schema.children ?? []),
          { componentName: 'Button', props: { children: 'outside' } },
        ],
      })
    })
    await page.waitForFunction(() =>
      window.monaco.editor
        .getModels()
        .some((model: { getValue(): string }) =>
          model.getValue().includes('function fromOutside()'),
        ),
    )

    await page
      .locator('.code-editor-pane')
      .getByRole('button', { name: '保存' })
      .click()
    await expect
      .poll(() =>
        page.evaluate(() => {
          const root =
            window.lowcodeEngine.project.currentDocument.exportSchema()
          return {
            methods: Object.keys(root.methods ?? {}),
            css: root.css,
            outside: root.children.some(
              (child: { props?: { children?: unknown } }) =>
                child.props?.children === 'outside',
            ),
          }
        }),
      )
      .toEqual({
        methods: ['fromOutside'],
        css: '.outside { color: red; }',
        outside: true,
      })
  })
})

for (const tab of ['index.js', 'index.css']) {
  test(`saves what the editor of ${tab} shows`, async ({ page, runtime }) => {
    const errors = collectErrors(page)
    await openDesigner(page, runtime)
    await page.evaluate(() => {
      const doc = window.lowcodeEngine.project.currentDocument
      doc.importSchema({ ...doc.exportSchema(), css: '.saved { color: red; }' })
    })
    await showPanel(page, 'codeEditor')
    const pane = page.locator('.code-editor-pane')
    await pane.getByRole('tab', { name: tab }).click()
    const editor = pane.getByRole('tabpanel').locator('.monaco-editor')
    await expect(editor.first()).toBeVisible()
    const shown = () =>
      page.evaluate(() =>
        window.monaco.editor
          .getEditors()
          .find((item: { getDomNode(): Element }) =>
            item
              .getDomNode()
              .closest(
                '.code-editor-pane [role=tabpanel]:not([aria-hidden=true])',
              ),
          )
          ?.getValue(),
      )
    const save = async () => {
      await pane.getByRole('button', { name: '保存' }).click()
      return page.evaluate(() => {
        const { css, meta, ...root } =
          window.lowcodeEngine.project.currentDocument.exportSchema()
        return { css, code: meta.originCode, page: { ...root, meta } }
      })
    }
    const before = await save()
    const text = await shown()
    expect(text).toBe(tab === 'index.js' ? before.code : before.css)

    const typed = tab === 'index.js' ? ' // typed' : ' .typed'
    await editor.first().locator('.view-lines').click()
    await page.keyboard.press('Control+End')
    await page.keyboard.type(typed)
    await expect.poll(shown).toContain(typed)
    for (let i = 0; i < typed.length; i++) {
      await page.keyboard.press('Backspace')
    }
    await expect.poll(shown).toBe(text)
    expect(await save()).toEqual(before)

    // Undo to the saved text, and redo
    await editor.first().locator('.view-lines').click()
    await page.keyboard.press('Control+End')
    await page.keyboard.type(tab === 'index.js' ? ' // again' : ' /* again */')
    const again = await shown()
    expect(again).not.toBe(text)
    for (let i = 0; i < 20 && (await shown()) !== text; i++) {
      await page.keyboard.press('Control+z')
    }
    expect(await shown()).toBe(text)
    expect(await save()).toEqual(before)
    await editor.first().locator('.view-lines').click()
    for (let i = 0; i < 20 && (await shown()) !== again; i++) {
      await page.keyboard.press('Control+Shift+z')
    }
    expect(await shown()).toBe(again)
    const redone = await save()
    expect(tab === 'index.js' ? redone.code : redone.css).toBe(again)
    expect(errors).toEqual([])
  })
}

for (const tab of ['index.js', 'index.css'] as const) {
  test.describe(`the pages in the editor of ${tab}`, () => {
    const isJs = tab === 'index.js'
    const typed = isJs ? ' // typed' : '/* typed */'
    const sourcePane = (page: Page) => page.locator('.code-editor-pane')

    async function openTab(page: Page) {
      await showPanel(page, 'codeEditor')
      await sourcePane(page).getByRole('tab', { name: tab }).click()
    }

    /** The text in the editor. */
    const shown = (page: Page): Promise<string | undefined> =>
      page.evaluate(() =>
        window.monaco?.editor
          .getEditors()
          .find((item: { getDomNode(): Element }) =>
            item
              .getDomNode()
              .closest(
                '.code-editor-pane [role=tabpanel]:not([aria-hidden=true])',
              ),
          )
          ?.getValue(),
      )

    async function type(page: Page) {
      await expect.poll(() => shown(page)).toBeDefined()
      await sourcePane(page)
        .getByRole('tabpanel')
        .locator('.monaco-editor .view-lines')
        .click()
      await page.keyboard.press('Control+End')
      await page.keyboard.type(typed)
      await expect.poll(() => shown(page)).toContain(typed)
    }

    const save = (page: Page) =>
      sourcePane(page).getByRole('button', { name: '保存' }).click()

    /** The text saved in a page. */
    const saved = (page: Page, path: string): Promise<string | undefined> =>
      page.evaluate(
        ({ path, isJs }) => {
          const root = window.lowcodeEngine.project
            .exportSchema()
            .componentsTree.find(
              (root: { fileName: string }) => root.fileName === path,
            )
          return isJs ? root.meta?.originCode : root.css
        },
        { path, isJs },
      )

    async function openPage(page: Page, path: string) {
      await showPanel(page, 'pagesPane')
      await page
        .locator('.lowcode-pages-page')
        .filter({ hasText: new RegExp(`^${path}$`) })
        .click()
      await openTab(page)
    }

    async function newPage(page: Page, path: string) {
      await showPanel(page, 'pagesPane')
      await page.locator('.lowcode-pages-add-page').click()
      const dialog = page.locator('.ant-modal')
      await dialog.locator('input').fill(path)
      await dialog.locator('.ant-modal-footer .ant-btn-primary').click()
      await expect(dialog).toBeHidden()
      await openTab(page)
    }

    /** Adds a page with the texts of the first one, which stays open. */
    async function copyPage(page: Page) {
      await page.evaluate(() => {
        const { project } = window.lowcodeEngine
        const first = project.currentDocument
        first.importSchema({
          ...first.exportSchema(),
          fileName: '/first',
          css: '.saved { color: red; }',
        })
        const { css, meta, state, methods, lifeCycles } = first.exportSchema()
        project.openDocument({
          componentName: 'Page',
          fileName: '/copy',
          props: {},
          children: [],
          css,
          meta,
          state,
          methods,
          lifeCycles,
        })
        project.openDocument(first.id)
      })
    }

    test('stay apart when their texts are equal', async ({ page, runtime }) => {
      const errors = collectErrors(page)
      await openDesigner(page, runtime)
      await copyPage(page)
      await openTab(page)
      await expect.poll(() => shown(page)).toBeTruthy()
      const text = await shown(page)
      await save(page)
      await type(page)
      const edited = await shown(page)

      await openPage(page, '/copy')
      await expect.poll(() => shown(page)).toBe(text)
      await save(page)
      await expect.poll(() => saved(page, '/copy')).toBe(text)

      // Back: still there, still unsaved
      await openPage(page, '/first')
      await expect.poll(() => shown(page)).toBe(edited)
      expect(await saved(page, '/first')).toBe(text)
      await save(page)
      await expect.poll(() => saved(page, '/first')).toBe(edited)
      expect(await saved(page, '/copy')).toBe(text)
      await openPage(page, '/copy')
      await expect.poll(() => shown(page)).toBe(text)
      expect(errors).toEqual([])
    })

    test('stay apart when they are new', async ({ page, runtime }) => {
      const errors = collectErrors(page)
      await openDesigner(page, runtime)
      await newPage(page, '/one')
      await expect.poll(() => shown(page)).toBeDefined()
      const text = await shown(page)
      await type(page)
      const edited = await shown(page)
      await newPage(page, '/two')
      await expect.poll(() => shown(page)).toBe(text)
      await save(page)
      await expect.poll(() => saved(page, '/two')).toBe(text)
      await openPage(page, '/one')
      await expect.poll(() => shown(page)).toBe(edited)
      await save(page)
      await expect.poll(() => saved(page, '/one')).toBe(edited)
      expect(await saved(page, '/two')).toBe(text)
      expect(errors).toEqual([])
    })

    test('keep unsaved text only, when changed meanwhile', async ({
      page,
      runtime,
    }) => {
      await openDesigner(page, runtime)
      await copyPage(page)
      await openTab(page)
      await type(page)
      const edited = await shown(page)
      await openPage(page, '/copy')
      await expect.poll(() => shown(page)).not.toBe(edited)
      // Both pages change while the other one is shown
      const change = (path: string) =>
        page.evaluate((path) => {
          const doc = window.lowcodeEngine.project.documents.find(
            (doc: { exportSchema(): { fileName: string } }) =>
              doc.exportSchema().fileName === path,
          )
          const root = doc.exportSchema()
          doc.importSchema({
            ...root,
            css: `${root.css}/* outside */`,
            meta: {
              ...root.meta,
              originCode: `${root.meta?.originCode ?? 'export default {}'}// outside`,
            },
          })
        }, path)
      const before = await shown(page)
      await change('/first')
      expect(await shown(page)).toBe(before)
      await openPage(page, '/first')
      await expect.poll(() => shown(page)).toBe(edited)
      await change('/copy')
      expect(await shown(page)).toBe(edited)
      await openPage(page, '/copy')
      await expect.poll(() => shown(page)).toContain('outside')
      expect(await shown(page)).not.toContain('typed')
    })
  })
}
