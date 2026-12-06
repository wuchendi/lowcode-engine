import type { Frame, Locator, Page } from '@playwright/test'
import {
  clearPage,
  collectErrors,
  collectExternalRequests,
  expect,
  expectNoChinese,
  insert,
  isVue,
  openDesigner,
  pageSelector,
  settingsTab,
  showPanel,
  test,
  topButton,
} from './designer'

const IMAGE =
  'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'
const AUDIO =
  'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAESsAACJWAAACABAAZGF0YQAAAAA='
const DOCUMENT = 'data:text/html,<p>framed</p>'
const SCRIPT =
  '<script>parent.__ran = 1; top.__ran = 1</script><img src=x onerror="parent.__ran = 1">'

/** Chromium reports the scripts the sandbox stopped, Playwright's own too. */
const BLOCKED =
  "Blocked script execution in 'about:srcdoc' because the document's frame is sandboxed and the 'allow-scripts' permission is not set."
const unexpected = (errors: string[]) => errors.filter((e) => e !== BLOCKED)

/** Whether a script of SCRIPT ran in one of `frames`. */
const ran = async (frames: (Page | Frame)[]) =>
  (
    await Promise.all(frames.map((f) => f.evaluate(() => '__ran' in window)))
  ).some(Boolean)

/** The empty page of a designer. */
async function emptyCanvas(
  page: Page,
  runtime: Parameters<typeof openDesigner>[1],
) {
  const frame = await openDesigner(page, runtime)
  await clearPage(page)
  return { frame, root: frame.locator(pageSelector(runtime)) }
}

/** Component names of the selected nodes. */
const selected = (page: Page) =>
  page.evaluate(() =>
    window.LowCodeEngine.project.currentDocument.selection
      .getNodes()
      .map((node: { componentName: string }) => node.componentName),
  )

const setProp = (page: Page, index: number, name: string, value: unknown) =>
  page.evaluate(
    ({ index, name, value }) =>
      window.LowCodeEngine.project.currentDocument.root.children
        .get(index)
        .setPropValue(name, value),
    { index, name, value },
  )

/** Clicks the middle of an element with the mouse, whatever is there. */
async function clickAt(page: Page, element: Locator) {
  const box = await element.boundingBox()
  if (!box) throw new Error('Not visible')
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2)
}

test('renders native elements in the canvas', async ({ page, runtime }) => {
  const errors = collectErrors(page)
  const { root } = await emptyCanvas(page, runtime)
  const texts = ['div', 'span', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p']
  for (const tag of texts) {
    await insert(page, {
      componentName: tag,
      props: { children: `text of ${tag}`, className: 'e2e' },
    })
  }
  for (const [componentName, props] of Object.entries({
    a: { href: '/x', target: '_blank', children: 'text of a' },
    img: { src: IMAGE, alt: 'image' },
    video: { poster: IMAGE, controls: true, loop: true },
    audio: { src: AUDIO, controls: true },
    iframe: { src: DOCUMENT, title: 'framed' },
    HtmlContent: { html: '<b>html</b>', title: 'html' },
  })) {
    await insert(page, {
      componentName,
      props: { ...props, className: 'e2e' },
    })
  }
  for (const tag of [...texts, 'a']) {
    await expect(root.locator(`${tag}.e2e:not(.lc-frame)`)).toHaveText(
      `text of ${tag}`,
    )
  }
  await expect(root.locator('a.e2e')).toHaveAttribute('target', '_blank')
  await expect(root.locator('img.e2e')).toHaveAttribute('alt', 'image')
  await expect(root.locator('video.e2e')).toHaveJSProperty('loop', true)
  await expect(root.locator('video.e2e')).toHaveAttribute('poster', IMAGE)
  await expect(root.locator('audio.e2e')).toHaveJSProperty('controls', true)
  const frames = root.locator('span.e2e > iframe')
  await expect(frames).toHaveCount(2)
  await expect(
    root.frameLocator('iframe[title=framed]').locator('p'),
  ).toHaveText('framed')
  await expect(frames.nth(1)).toHaveAttribute('sandbox', '')
  await expect(frames.nth(1)).toHaveAttribute('srcdoc', '<b>html</b>')
  // The box of an iframe: 300x150 and its border
  for (const frame of await frames.all()) {
    const size = await frame.evaluate((el) => [el.clientWidth, el.clientHeight])
    expect(size).toEqual([300, 150])
  }
  // Only known attributes reach the elements
  expect(
    await root.locator('p.e2e').evaluate((el) => el.getAttributeNames()),
  ).toEqual(['class'])
  expect(unexpected(errors)).toEqual([])
})

test('selects and edits frames, links and headings', async ({
  page,
  runtime,
}) => {
  const errors = collectErrors(page)
  const { frame, root } = await emptyCanvas(page, runtime)
  for (const [componentName, props] of [
    ['h2', { children: 'title' }],
    ['a', { href: '/?navigated', children: 'link' }],
    ['a', { href: '/?opened', target: '_blank', children: 'blank' }],
    ['iframe', { src: DOCUMENT, className: 'f' }],
    ['HtmlContent', { html: '<b>html</b>', className: 'h' }],
  ] as const) {
    await insert(page, { componentName, props })
  }
  await expect(root.locator('iframe')).toHaveCount(2)
  const url = frame.url()
  await frame.evaluate(() => Object.assign(window, { e2eCanvas: true }))

  const targets: [Locator, string][] = [
    [root.locator('h2'), 'h2'],
    [root.locator('.f'), 'iframe'],
    [root.locator('a').nth(0), 'a'],
    [root.locator('.h'), 'HtmlContent'],
    [root.locator('a').nth(1), 'a'],
  ]
  for (const [target, name] of targets) {
    await clickAt(page, target)
    await expect.poll(() => selected(page)).toEqual([name])
  }
  await page.waitForTimeout(500)
  expect(frame.url()).toBe(url)
  expect(await frame.evaluate(() => 'e2eCanvas' in window)).toBe(true)
  expect(page.context().pages()).toHaveLength(1)

  await setProp(page, 0, 'children', 'edited title')
  await expect(root.locator('h2')).toHaveText('edited title')
  await setProp(page, 1, 'href', '/?edited')
  await expect(root.locator('a').nth(0)).toHaveAttribute('href', '/?edited')
  await setProp(page, 3, 'src', 'data:text/html,<p>edited</p>')
  await expect(root.frameLocator('.f iframe').locator('p')).toHaveText('edited')
  await setProp(page, 4, 'html', '<i>edited</i>')
  await expect(root.locator('.h iframe')).toHaveAttribute(
    'srcdoc',
    '<i>edited</i>',
  )
  await setProp(page, 4, 'style', { width: '400px', height: '80px' })
  await expect(root.locator('.h')).toHaveCSS('width', '400px')
  expect(unexpected(errors)).toEqual([])
})

test('runs no script of an HtmlContent', async ({ page, runtime }) => {
  const errors = collectErrors(page)
  // The image of SCRIPT: not an image, without a "not found" error
  let images = 0
  await page.context().route('**/x', (route) => {
    images++
    return route.fulfill({ body: 'x' })
  })
  /** Waits for the document to load its image, then for nothing to run. */
  const expectBlocked = async (errors: string[], frames: (Page | Frame)[]) => {
    await expect.poll(() => images).toBeGreaterThan(0)
    await frames[0].waitForTimeout(1000)
    expect(await ran(frames)).toBe(false)
    expect(unexpected(errors)).toEqual([])
    images = 0
  }

  const { frame, root } = await emptyCanvas(page, runtime)
  await insert(page, {
    componentName: 'HtmlContent',
    props: {
      html: SCRIPT,
      sandbox: 'allow-scripts allow-same-origin',
      className: 'h',
    },
  })
  await expect(root.locator('.h iframe')).toHaveAttribute('sandbox', '')
  await expectBlocked(errors, [page, frame])

  await topButton(page, '保存到本地').click()
  const previewErrors: string[] = []
  page.context().once('page', (popup) => {
    popup.on('pageerror', (error) => previewErrors.push(error.message))
    popup.on('console', (message) => {
      if (message.type() === 'error') previewErrors.push(message.text())
    })
  })
  const [preview] = await Promise.all([
    page.waitForEvent('popup'),
    topButton(page, '预览').click(),
  ])
  const html = preview.locator('iframe.h')
  await expect(html).toHaveAttribute('sandbox', '')
  await expect(html).toHaveAttribute('srcdoc', SCRIPT)
  // The preview renders the element itself
  await expect(preview.locator('.lc-frame')).toHaveCount(0)
  await expectBlocked(previewErrors, [preview])

  // The same document does run its scripts in an iframe without a sandbox
  for (const target of [frame, preview]) {
    await target.evaluate((html) => {
      const control = document.createElement('iframe')
      control.srcdoc = html
      document.body.appendChild(control)
    }, SCRIPT)
    await expect.poll(() => ran([target])).toBe(true)
  }
})

/** The cards of the pane, by component name: Chinese and English titles. */
const BASIC = {
  div: ['容器', 'Container'],
  span: ['文本', 'Text'],
  h1: ['一级标题', 'Heading 1'],
  h2: ['二级标题', 'Heading 2'],
  h3: ['三级标题', 'Heading 3'],
  h4: ['四级标题', 'Heading 4'],
  h5: ['五级标题', 'Heading 5'],
  h6: ['六级标题', 'Heading 6'],
  p: ['段落', 'Paragraph'],
  img: ['图片', 'Image'],
  a: ['链接', 'Link'],
}
const MEDIA = {
  video: ['视频', 'Video'],
  audio: ['音频', 'Audio'],
  iframe: ['嵌入网页', 'Embedded page'],
  HtmlContent: ['HTML 内容', 'HTML content'],
}
const CARDS: Record<string, string[]> = { ...BASIC, ...MEDIA }
const NAMES = Object.keys(CARDS)

interface ElementSchema {
  componentName: string
  props: Record<string, unknown>
}

/** The schema an element's card inserts. */
const snippetOf = (page: Page, name: string): Promise<ElementSchema> =>
  page.evaluate(
    (name) =>
      JSON.parse(
        JSON.stringify(
          window.LowCodeEngine.material
            .getAssets()
            .components.find((item: any) => item.componentName === name)
            .snippets[0].schema,
        ),
      ),
    name,
  )

/** Inserts an element's snippet with a class. */
async function insertSnippet(page: Page, name: string, className: string) {
  const schema = await snippetOf(page, name)
  await insert(page, { ...schema, props: { ...schema.props, className } })
}

/** The field of the settings pane with a title. */
const settingsField = (page: Page, title: string) =>
  page.locator('.lc-settings-main .lc-field', {
    has: page.locator('.lc-field-title', { hasText: title }),
  })

for (const [index, locale] of (['zh-CN', 'en-US'] as const).entries()) {
  test(`offers the elements first in the components pane, ${locale}`, async ({
    page,
    runtime,
  }) => {
    await openDesigner(page, runtime, locale)
    await showPanel(page, 'componentsPane')
    const pane = page.locator('.lowcode-component-panel')
    const tab = pane.getByRole('tab').first()
    await expect(tab).toHaveText(['基础组件', 'Basic components'][index])
    await expect(tab).toHaveAttribute('aria-selected', 'true')
    const categories = pane
      .getByRole('tabpanel')
      .locator('.lowcode-component-category')
    await expect(categories).toHaveCount(2)
    for (const [i, [titles, cards]] of (
      [
        [['基础元素', 'Basic elements'], BASIC],
        [['媒体元素', 'Media elements'], MEDIA],
      ] as const
    ).entries()) {
      const category = categories.nth(i)
      await expect(category.locator('.ant-collapse-header')).toHaveText(
        titles[index],
      )
      await expect(category.locator('.snippet')).toHaveText(
        Object.values(cards).map((texts) => texts[index]),
      )
    }
    const images = categories.locator('.snippet img')
    await expect(images).toHaveCount(NAMES.length)
    for (const image of await images.all()) {
      await expect(image).toHaveJSProperty('naturalWidth', 56)
    }
    if (locale === 'zh-CN') return

    await expectNoChinese(tab)
    await expectNoChinese(pane.getByRole('tabpanel'))
    // The settings of every element
    for (const name of NAMES) {
      await clearPage(page)
      await insertSnippet(page, name, 'e2e')
      await page.evaluate(() =>
        window.LowCodeEngine.project.currentDocument.root.children
          .get(0)
          .select(),
      )
      const settings = page.locator('.lc-settings-main')
      await expect(
        settings.locator('.lc-settings-breadcrumb-item').last(),
      ).toHaveText(CARDS[name][1])
      if (name !== 'div') {
        await settingsTab(page, 'Props')
        await expect(settings.locator('.lc-field').first()).toBeVisible()
        await expectNoChinese(settings)
      }
      await settingsTab(page, 'Events')
      await settings.getByText('Component events').click()
      await expectNoChinese(page.locator('.event-menu'))
      await page.mouse.move(0, 0)
    }
  })
}

test('inserts every element visible and selectable', async ({
  page,
  baseURL,
  runtime,
}) => {
  const errors = collectErrors(page)
  const external = collectExternalRequests(page, baseURL)
  const { root } = await emptyCanvas(page, runtime)
  for (const name of NAMES) {
    await insertSnippet(page, name, 'e2e')
    const element = root.locator('.e2e')
    await expect(element, name).toBeVisible()
    await clickAt(page, element)
    await expect.poll(() => selected(page)).toEqual([name])
    if (name === 'div') {
      const box = await element.boundingBox()
      expect(box?.height).toBeGreaterThan(30)
    }
    await clearPage(page)
    await expect(element).toHaveCount(0)
  }
  expect([...external]).toEqual([])
  expect(unexpected(errors)).toEqual([])
})

test('drags an element from the components pane to the canvas', async ({
  page,
  runtime,
}) => {
  const errors = collectErrors(page)
  const { root } = await emptyCanvas(page, runtime)
  await showPanel(page, 'componentsPane')
  const card = page.locator('.lowcode-component-panel .snippet', {
    hasText: '二级标题',
  })
  const from = await card.boundingBox()
  const to = await root.boundingBox()
  if (!from || !to) throw new Error('Not visible')
  await page.mouse.move(from.x + 40, from.y + 40)
  await page.mouse.down()
  await page.mouse.move(from.x + 60, from.y + 50, { steps: 5 })
  // Right of the pane, which covers the left part of the canvas
  await page.mouse.move(to.x + to.width * 0.75, to.y + 40, { steps: 20 })
  await page.mouse.up()
  await expect(root.locator('h2')).toHaveText('二级标题')
  await expect(root.locator('h2')).toBeVisible()
  expect(errors).toEqual([])
})

test('edits, previews and generates the elements', async ({
  page,
  runtime,
}) => {
  const errors = collectErrors(page)
  let images = 0
  await page.context().route('**/x', (route) => {
    images++
    return route.fulfill({ body: 'x' })
  })
  const { frame, root } = await emptyCanvas(page, runtime)
  for (const name of NAMES) await insertSnippet(page, name, `e2e-${name}`)
  const select = (name: string) =>
    page.evaluate(
      (index) =>
        window.LowCodeEngine.project.currentDocument.root.children
          .get(index)
          .select(),
      NAMES.indexOf(name),
    )

  // The text of an element, then the html, in the settings pane
  for (const name of ['h3', 'a']) {
    await select(name)
    await settingsField(page, '文本内容')
      .locator('input')
      .fill(`edited ${name}`)
    await expect(root.locator(name)).toHaveText(`edited ${name}`)
  }
  await select('HtmlContent')
  const html = settingsField(page, 'HTML 代码').locator('textarea')
  await html.fill('<b>edited html</b>')
  const content = root.locator('.e2e-HtmlContent iframe')
  await expect(content).toHaveAttribute('srcdoc', '<b>edited html</b>')
  await expect(
    root.frameLocator('.e2e-HtmlContent iframe').locator('b'),
  ).toHaveText('edited html')
  await html.fill(SCRIPT)
  await expect(content).toHaveAttribute('srcdoc', SCRIPT)
  await expect(content).toHaveAttribute('sandbox', '')
  await expect.poll(() => images).toBeGreaterThan(0)
  await page.waitForTimeout(1000)
  expect(await ran([page, frame])).toBe(false)

  // The preview
  await topButton(page, '保存到本地').click()
  images = 0
  const previewErrors: string[] = []
  page.context().once('page', (popup) => {
    popup.on('pageerror', (error) => previewErrors.push(error.message))
    popup.on('console', (message) => {
      if (message.type() === 'error') previewErrors.push(message.text())
    })
  })
  const [preview] = await Promise.all([
    page.waitForEvent('popup'),
    topButton(page, '预览').click(),
  ])
  for (const name of NAMES) {
    const tag = name === 'HtmlContent' ? 'iframe' : name
    const element = preview.locator(`${tag}.e2e-${name}`)
    // An empty container has no height outside the canvas
    if (name === 'div') await expect(element).toBeAttached()
    else await expect(element, name).toBeVisible()
  }
  await expect(preview.locator('h3')).toHaveText('edited h3')
  const previewed = preview.locator('.e2e-HtmlContent')
  await expect(previewed).toHaveAttribute('sandbox', '')
  await expect(previewed).toHaveAttribute('srcdoc', SCRIPT)
  await expect.poll(() => images).toBeGreaterThan(0)
  await preview.waitForTimeout(1000)
  expect(await ran([preview])).toBe(false)
  expect(unexpected(previewErrors)).toEqual([])
  await preview.close()

  // The generated page, in the dialog of the code generator
  await topButton(page, '出码').click()
  const file = `src/pages/index.${isVue(runtime) ? 'vue' : 'jsx'}`
  await page
    .locator('.lowcode-code-generator-files li', { hasText: file })
    .click()
  const code = () =>
    page.evaluate(
      (file) =>
        (window.monaco?.editor.getModels() ?? [])
          .find((model: any) => model.uri.path.endsWith(file))
          ?.getValue() ?? '',
      file,
    ) as Promise<string>
  await expect.poll(code).not.toBe('')
  const source = await code()
  for (const name of NAMES.filter((name) => name !== 'HtmlContent')) {
    expect(source).toMatch(
      new RegExp(`<${name}\\b[^<]*?class(Name)?="e2e-${name}"`),
    )
  }
  expect(source).toContain('edited h3')
  // The embedded page, and the HTML content in a sandbox
  expect(source.match(/<iframe\b/g)).toHaveLength(2)
  expect(source).toMatch(
    /<iframe\s+sandbox=""\s+:?src[dD]oc=[^]*?class(Name)?="e2e-HtmlContent"/,
  )
  expect(unexpected(errors)).toEqual([])
})
