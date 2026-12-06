import type { Frame, Locator, Page } from '@playwright/test'
import type { Runtime } from './designer'
import {
  clearPage,
  collectErrors,
  drag,
  expect,
  insert,
  nodesOf,
  openDesigner,
  pageSelector,
  test,
  topButton,
} from './designer'

/** The Ant Design components among them. */
const ANT_DESIGN: Record<Runtime, string[]> = {
  vue2: [
    'AAnchorLink',
    'AButtonGroup',
    'ACardGrid',
    'ACol',
    'AFormModelItem',
    'ALayoutContent',
    'ALayoutFooter',
    'ALayoutHeader',
    'AMenuDivider',
    'ARadioButton',
    'ARow',
    'ATagCheckableTag',
    'AUploadDragger',
  ],
  vue3: [
    'AIcon',
    'AButtonGroup',
    'ACardGrid',
    'ACheckableTag',
    'ACol',
    'AImagePreviewGroup',
    'ALayoutContent',
    'ALayoutFooter',
    'ALayoutHeader',
    'AMonthPicker',
    'AQuarterPicker',
    'ARow',
    'ASkeletonAvatar',
    'ASkeletonButton',
    'ASkeletonImage',
    'ASkeletonInput',
    'ATypographyLink',
    'AUploadDragger',
    'AWeekPicker',
  ],
  react: [
    'Form.Item',
    'Icon',
    'Radio.Button',
    'Cascader.Panel',
    'Skeleton.Image',
    'Skeleton.Node',
    'Typography.Link',
    'Upload.Dragger',
  ],
}

/** Components dragged from the components pane, by runtime. */
const COMPONENTS: Record<Runtime, string[]> = {
  vue2: [
    'ElButtonGroup',
    'ElIcon',
    'ElMain',
    'ElScrollbar',
    'ElTimeSelect',
    'ElTimelineItem',
    'VanGridItem',
    'VanNotify',
    ...ANT_DESIGN.vue2,
  ],
  vue3: ['ElFormItem', 'VanGridItem', ...ANT_DESIGN.vue3],
  react: ANT_DESIGN.react,
}

/** The element of each component. */
const ELEMENTS: Record<string, string> = {
  AAnchorLink: '.ant-anchor-link',
  AButtonGroup: '.ant-btn-group',
  ACardGrid: '.ant-card-grid',
  ACheckableTag: '.ant-tag-checkable',
  ACol: '.ant-col',
  AFormModelItem: '.ant-form-item',
  AIcon: '.anticon',
  // Renders its children only
  AImagePreviewGroup: '.lc-container-placeholder',
  ALayoutContent: '.ant-layout-content',
  ALayoutFooter: '.ant-layout-footer',
  ALayoutHeader: '.ant-layout-header',
  AMenuDivider: '.ant-menu-item-divider',
  AMonthPicker: '.ant-picker',
  AQuarterPicker: '.ant-picker',
  ARadioButton: '.ant-radio-button-wrapper',
  ARow: '.ant-row',
  ASkeletonAvatar: '.ant-skeleton:has(.ant-skeleton-avatar)',
  ASkeletonButton: '.ant-skeleton:has(.ant-skeleton-button)',
  ASkeletonImage: '.ant-skeleton:has(.ant-skeleton-image)',
  ASkeletonInput: '.ant-skeleton:has(.ant-skeleton-input)',
  ATagCheckableTag: '.ant-tag-checkable',
  ATypographyLink: 'a.ant-typography',
  AUploadDragger: 'span:has(> .ant-upload-drag)',
  AWeekPicker: '.ant-picker',
  'Cascader.Panel': '.ant-cascader-panel',
  ElButtonGroup: '.el-button-group',
  ElFormItem: '.el-form-item',
  ElIcon: '[class*="el-icon-"]',
  ElMain: '.el-main',
  ElScrollbar: '.el-scrollbar',
  ElTimeSelect: '.el-date-editor--time-select',
  ElTimelineItem: '.el-timeline-item',
  'Form.Item': '.ant-form-item',
  Icon: '.anticon',
  'Radio.Button': '.ant-radio-button-wrapper',
  'Skeleton.Image': '.ant-skeleton:has(.ant-skeleton-image)',
  'Skeleton.Node': '.ant-skeleton:has(.ant-skeleton-node)',
  'Typography.Link': 'a.ant-typography',
  'Upload.Dragger': 'span:has(> .ant-upload-drag)',
  VanGridItem: '.van-grid-item',
  VanNotify: '.van-notify',
}

/** Components their children cover: emptied, they show themselves. */
const COVERED = [
  'AButtonGroup',
  'ACol',
  'AImagePreviewGroup',
  'ARow',
  'ElButtonGroup',
  'ElScrollbar',
]

/** Components with a child in the middle: where they show, from the top left. */
const UNCOVERED: Record<string, { x: number; y: number }> = {
  AFormModelItem: { x: 4, y: 4 },
  AUploadDragger: { x: 4, y: 4 },
  'Form.Item': { x: 4, y: 4 },
  'Skeleton.Node': { x: 4, y: 4 },
  'Upload.Dragger': { x: 4, y: 4 },
}

/** Parents to drop into other than their snippet: a vertical menu, a group without `options`. */
const PARENTS: Record<string, object> = {
  AMenuDivider: {
    componentName: 'AMenu',
    children: [
      { componentName: 'AMenuItem', props: { key: '1' }, children: '1' },
      { componentName: 'AMenuItem', props: { key: '2' }, children: '2' },
    ],
  },
  'Radio.Button': {
    componentName: 'Radio.Group',
    children: [
      { componentName: 'Radio', props: { value: 'a' }, children: 'a' },
      { componentName: 'Radio', props: { value: 'b' }, children: 'b' },
    ],
  },
}

/** Generated as the icon of the snippet's `type`, not under their own name. */
const ICONS: Partial<Record<Runtime, string>> = { vue3: 'AIcon', react: 'Icon' }

/** The parent a component is restricted to and the snippet of that parent. */
function parentOf(page: Page, name: string) {
  return page.evaluate((name) => {
    const metas = window.LowCodeEngine.material.getComponentMetasMap()
    const metadata = (name: string) => metas.get(name)?.getMetadata()
    const parents =
      metadata(name)?.configure?.component?.nestingRule?.parentWhitelist
    if (!Array.isArray(parents)) return null
    const isContainer = (name: string) =>
      metadata(name)?.configure?.component?.isContainer
    const parent: string = parents.find(isContainer) ?? parents[0]
    return {
      name: parent,
      schema: metadata(parent)?.snippets[0].schema as object,
    }
  }, name)
}

/**
 * Expects the selection to be a node and its box to be drawn around `element`;
 * the box of a popup may hold its overlay as well.
 */
async function expectSelected(
  page: Page,
  id: string,
  element: Pick<Locator, 'boundingBox'>,
  overlay = false,
) {
  await expect
    .poll(() =>
      page.evaluate(() =>
        window.LowCodeEngine.project.currentDocument.selection
          .getNodes()
          .map((node: { id: string }) => node.id),
      ),
    )
    .toEqual([id])
  const box = page.locator('.lc-borders-selecting')
  await expect(box).toHaveCount(1)
  // Its border is around the element
  await expect
    .poll(async () => {
      const rect = await element.boundingBox()
      const border = await box.boundingBox()
      if (!rect?.width || !rect.height || !border) return 'nothing to see'
      const outside = [
        rect.x - border.x,
        rect.y - border.y,
        border.x + border.width - rect.x - rect.width,
        border.y + border.height - rect.y - rect.height,
      ]
      const fits = (side: number) => side >= -4 && (overlay || side <= 4)
      return outside.every(fits) || outside
    })
    .toBe(true)
}

/** Clicks a dropped node where it shows and expects it selected. */
async function clickNode(page: Page, frame: Frame, name: string, id: string) {
  await page.evaluate(
    ([id, empty]) => {
      const doc = window.LowCodeEngine.project.currentDocument
      const children: { remove(): void }[] = []
      if (empty)
        doc.getNodeById(id).children.forEach((child: any) => {
          children.push(child)
        })
      for (const child of children) child.remove()
      doc.selection.clear()
    },
    [id, COVERED.includes(name)] as const,
  )
  // In the frame, for Playwright to click it there
  const dom = () =>
    frame.evaluateHandle(
      (id) =>
        window.parent.LowCodeEngine.project.currentDocument
          .getNodeById(id)
          .getDOMNode() as Element | null,
      id,
    )
  await expect
    .poll(async () =>
      (await dom()).evaluate(
        (element, selector) => !!element?.matches(selector),
        ELEMENTS[name],
      ),
    )
    .toBe(true)
  const element = (await dom()).asElement()
  if (!element) throw new Error(`${name} has no element`)
  await element.click({ position: UNCOVERED[name], timeout: 30_000 })
  await expectSelected(page, id, element)
}

/** The code the generator dialog shows for the page. */
async function generatedPage(page: Page) {
  await topButton(page, '出码').click()
  const dialog = page.locator('.lowcode-code-generator')
  await expect(dialog.locator('.monaco-editor').first()).toBeVisible()
  // Components it cannot import, among others
  await expect(dialog.locator('.ant-alert')).toHaveCount(0)
  const code = () =>
    page.evaluate(() => {
      const model = window.monaco?.editor
        .getModels()
        .find((model: any) => /src\/pages\/index\.\w+$/.test(model.uri.path))
      return (model?.getValue() as string) ?? ''
    })
  await expect.poll(code).not.toBe('')
  return code()
}

test('drags the added components in, selects them and generates their code', async ({
  page,
  runtime,
}) => {
  test.setTimeout((1 + COMPONENTS[runtime].length) * 60_000)
  const errors = collectErrors(page)
  for (const name of COMPONENTS[runtime])
    await test.step(name, async () => {
      const frame = await openDesigner(page, runtime)
      await clearPage(page)
      const parent = await parentOf(page, name)
      let target: Locator | undefined
      if (parent) {
        await insert(page, PARENTS[name] ?? parent.schema)
        target = frame.locator(
          `${pageSelector(runtime)} > :not(.lc-container-placeholder)`,
        )
        await expect(target).toHaveCount(1)
        await expect(target).toBeVisible()
      }
      const before = (await nodesOf(page, name)).map((node) => node.id)
      await drag(page, name, target)
      const dropped = async () =>
        (await nodesOf(page, name)).find((node) => !before.includes(node.id))
      await expect
        .poll(async () => (await dropped())?.rect?.height)
        .toBeGreaterThan(0)
      if (parent) expect((await dropped())?.parent).toBe(parent.name)
      await clickNode(page, frame, name, (await dropped())?.id as string)

      const code = await generatedPage(page)
      // React: `const TypographyText = Typography.Text`
      const tag =
        ICONS[runtime] === name ? 'SmileOutlined' : name.replaceAll('.', '')
      expect(code).toContain(`<${tag}`)
      expect(code).toMatch(
        /^import \{[^}]+\} from '(antd|@ant-design\/icons(-vue)?|ant-design-vue|element-plus|element-ui|vant)'/m,
      )
    })
  expect(errors).toEqual([])
})

/** Empty parents that take no placeholder: where to drop which child. */
const EMPTY_PARENTS: Partial<
  Record<
    Runtime,
    {
      name: string
      element: string
      child: string
      /** The element of the child, if it is not in a popup. */
      shows?: string
      within?: string
    }[]
  >
> = {
  vue2: [
    {
      name: 'AMenu',
      element: '.ant-menu',
      child: 'AMenuItem',
      shows: '.ant-menu-item',
    },
    {
      name: 'AMenuSubMenu',
      element: '.ant-menu-submenu',
      child: 'AMenuItem',
      within: 'AMenu',
    },
    {
      name: 'AMenuItemGroup',
      element: '.ant-menu-item-group',
      child: 'AMenuItem',
      shows: '.ant-menu-item',
      within: 'AMenu',
    },
    { name: 'ASelect', element: '.ant-select', child: 'ASelectOption' },
    {
      name: 'AList',
      element: '.ant-list',
      child: 'AListItem',
      shows: '.ant-list-item',
    },
  ],
  vue3: [
    {
      name: 'ATree',
      element: '.ant-tree',
      child: 'ATreeNode',
      shows: '.ant-tree-list .ant-tree-treenode',
    },
    { name: 'ATreeSelect', element: '.ant-select', child: 'ATreeSelectNode' },
    {
      name: 'AList',
      element: '.ant-list',
      child: 'AListItem',
      shows: '.ant-list-item',
    },
    {
      name: 'ASteps',
      element: '.ant-steps',
      child: 'AStep',
      shows: '.ant-steps-item',
    },
    {
      name: 'ElRadioGroup',
      element: '.el-radio-group',
      child: 'ElRadio',
      shows: '.el-radio',
    },
    {
      name: 'ElCheckboxGroup',
      element: '.el-checkbox-group',
      child: 'ElCheckbox',
      shows: '.el-checkbox',
    },
  ],
}

test('drops into empty parents that take no placeholder', {
  tag: '@vue',
}, async ({ page, runtime }) => {
  const parents = EMPTY_PARENTS[runtime] ?? []
  test.setTimeout((1 + parents.length) * 60_000)
  const errors = collectErrors(page)
  const frame = await openDesigner(page, runtime)
  for (const { name, element, child, shows, within } of parents)
    await test.step(name, async () => {
      await clearPage(page)
      const schema = { componentName: name, props: {} }
      await insert(
        page,
        within
          ? { componentName: within, props: {}, children: [schema] }
          : schema,
      )
      const target = frame.locator(`${pageSelector(runtime)} ${element}`)
      await expect(target).toBeVisible()
      await expect(
        frame.locator(`${pageSelector(runtime)} .lc-container-placeholder`),
      ).toHaveCount(0)

      // `insert` selects the node
      await page.evaluate(() =>
        window.LowCodeEngine.project.currentDocument.selection.clear(),
      )
      await target.click()
      await expect
        .poll(() =>
          page.evaluate(() =>
            window.LowCodeEngine.project.currentDocument.selection
              .getNodes()
              .map((node: { componentName: string }) => node.componentName),
          ),
        )
        .toEqual([name])

      await drag(page, child, target)
      await expect
        .poll(async () =>
          (await nodesOf(page, child)).map((node) => node.parent),
        )
        .toEqual([name])
      if (shows) await expect(target.locator(shows)).toBeVisible()
    })
  expect(errors).toEqual([])
})

test('an empty radio or checkbox group shows its options', {
  tag: '@vue3',
}, async ({ page, runtime }) => {
  const frame = await openDesigner(page, runtime)
  for (const [name, element] of [
    ['ElRadioGroup', '.el-radio-group'],
    ['ElCheckboxGroup', '.el-checkbox-group'],
  ])
    await test.step(name, async () => {
      await clearPage(page)
      await insert(page, {
        componentName: name,
        props: {
          options: [
            { label: 'One', value: 1 },
            { label: 'Two', value: 2 },
          ],
        },
      })
      await expect(
        frame.locator(`${pageSelector(runtime)} ${element} > *`),
      ).toHaveText(['One', 'Two'])
    })
})

test('popups of Vant show their message and take children', {
  tag: '@vue',
}, async ({ page, runtime }) => {
  const errors = collectErrors(page)
  const frame = await openDesigner(page, runtime)
  const model = runtime === 'vue2' ? 'v-model' : 'v-model:show'
  for (const [name, element] of [
    ['VanDialog', '.van-dialog'],
    ['VanNotify', '.van-notify'],
  ])
    await test.step(name, async () => {
      await clearPage(page)
      await insert(page, {
        componentName: name,
        props: { message: 'The message', [model]: true },
      })
      const target = frame.locator(element)
      await expect(target).toContainText('The message')

      await page.evaluate(() =>
        window.LowCodeEngine.project.currentDocument.selection.clear(),
      )
      await target.getByText('The message').click()
      await expect
        .poll(() =>
          page.evaluate(() =>
            window.LowCodeEngine.project.currentDocument.selection
              .getNodes()
              .map((node: { componentName: string }) => node.componentName),
          ),
        )
        .toEqual([name])

      await drag(page, 'VanButton', target)
      await expect
        .poll(async () =>
          (await nodesOf(page, 'VanButton')).map((node) => node.parent),
        )
        .toEqual([name])
      await expect(target.locator('.van-button').first()).toBeVisible()
    })
  expect(errors).toEqual([])
})

/** Sets a prop of the only node of a component. */
function setProp(page: Page, name: string, prop: string, value: unknown) {
  return page.evaluate(
    ([name, prop, value]) => {
      window.LowCodeEngine.project.currentDocument.nodesMap.forEach(
        (node: any) => {
          if (node.componentName === name) node.setPropValue(prop, value)
        },
      )
    },
    [name, prop, value] as const,
  )
}

/** The popups of Vant, closed when they are dropped, and what they show. */
const POPUPS = {
  VanDialog: '.van-dialog',
  VanImagePreview: '.van-image-preview img',
}

const IMAGE = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40"/></svg>')}`

for (const [name, content] of Object.entries(POPUPS))
  test(`drags ${name} in, opens and selects it and generates its code`, {
    tag: '@vue',
  }, async ({ page, runtime }) => {
    const errors = collectErrors(page)
    const frame = await openDesigner(page, runtime)
    await clearPage(page)
    await drag(page, name)
    await expect
      .poll(async () => (await nodesOf(page, name)).map((node) => node.parent))
      .toEqual(['Page'])
    await expect(frame.locator(content)).toHaveCount(0)

    if (name === 'VanImagePreview') await setProp(page, name, 'images', [IMAGE])
    const model = runtime === 'vue2' ? 'v-model' : 'v-model:show'
    await setProp(page, name, model, true)
    await expect(frame.locator(content)).toBeVisible()
    if (name === 'VanDialog')
      await expect(frame.locator(content)).toContainText('弹出框')

    await page.evaluate(() =>
      window.LowCodeEngine.project.currentDocument.selection.clear(),
    )
    await frame.locator(content).click({ position: { x: 4, y: 30 } })
    const [node] = await nodesOf(page, name)
    await expectSelected(page, node.id, frame.locator(content), true)

    const code = await generatedPage(page)
    expect(code).toContain(`<${name}`)
    const exported = name.replace('Van', '')
    expect(code).toMatch(
      new RegExp(`^import \\{[^}]*\\b${exported}\\b[^}]*\\} from 'vant'`, 'm'),
    )
    // Vant 2 exports functions, the components are their statics
    if (runtime === 'vue2')
      expect(code).toContain(`const ${name} = ${exported}.Component`)
    expect(errors).toEqual([])
  })

test('opens the dropdown menu in the slot of a dropdown and generates its code', {
  tag: '@vue',
}, async ({ page, runtime }) => {
  const errors = collectErrors(page)
  const frame = await openDesigner(page, runtime)
  const button = { componentName: 'ElButton', children: 'Open' }
  // Without a trigger the canvas puts its placeholder there
  for (const children of [[], [button]]) {
    await clearPage(page)
    await insert(page, {
      componentName: 'ElDropdown',
      props: { dropdown: { type: 'JSSlot', value: [] } },
      children,
    })
    await expect(frame.locator('.el-dropdown')).toBeVisible()
    // Its slot has no place on the canvas before it holds a menu
    await page.evaluate(() => {
      const doc = window.LowCodeEngine.project.currentDocument
      doc.nodesMap.forEach((node: any) => {
        if (node.componentName === 'ElDropdown')
          doc.insertNode(node.getProp('dropdown').slotNode, {
            componentName: 'ElDropdownMenu',
          })
      })
    })
    await expect
      .poll(async () =>
        (await nodesOf(page, 'ElDropdownMenu')).map((node) => node.parent),
      )
      .toEqual(['Slot'])
  }
  const menu = frame.locator('.el-dropdown-menu:visible')
  await frame.locator('.el-dropdown button').hover()
  await expect(menu.locator('.lc-container-placeholder')).toBeVisible()

  await page.evaluate(() =>
    window.LowCodeEngine.project.currentDocument.selection.clear(),
  )
  await menu.click()
  const [node] = await nodesOf(page, 'ElDropdownMenu')
  await expectSelected(page, node.id, menu)

  await page.evaluate(() => {
    const doc = window.LowCodeEngine.project.currentDocument
    doc.nodesMap.forEach((node: any) => {
      if (node.componentName === 'ElDropdownMenu')
        doc.insertNode(node, {
          componentName: 'ElDropdownItem',
          children: 'First',
        })
    })
  })
  await expect(menu.locator('.el-dropdown-menu__item')).toHaveText('First')

  const code = await generatedPage(page)
  expect(code).toMatch(/<ElDropdownMenu[\s\S]*<ElDropdownItem/)
  expect(code).toMatch(
    /^import \{[^}]*DropdownMenu\b[^}]*\} from 'element-(ui|plus)'/m,
  )
  expect(errors).toEqual([])
})

/** Layout parts: what holds them, if anything, and the button dropped in. */
const LAYOUT_PARTS: Partial<
  Record<Runtime, { name: string; within?: string; button: string }[]>
> = {
  vue2: [
    ...['ElHeader', 'ElFooter', 'ElAside', 'ElMain'].map((name) => ({
      name,
      within: 'ElContainer',
      button: 'ElButton',
    })),
    { name: 'ElContainer', button: 'ElButton' },
    { name: 'ElCol', within: 'ElRow', button: 'ElButton' },
  ],
  vue3: [],
}
for (const parts of Object.values(LAYOUT_PARTS))
  parts.push(
    ...['Header', 'Content', 'Footer', 'Sider'].map((name) => ({
      name: `ALayout${name}`,
      within: 'ALayout',
      button: 'AButton',
    })),
    { name: 'ACol', within: 'ARow', button: 'AButton' },
    { name: 'VanCol', within: 'VanRow', button: 'VanButton' },
  )

test('drops a button into every layout part', { tag: '@vue' }, async ({
  page,
  runtime,
}) => {
  const errors = collectErrors(page)
  const frame = await openDesigner(page, runtime)
  for (const { name, within, button } of LAYOUT_PARTS[runtime] ?? [])
    await test.step(name, async () => {
      await clearPage(page)
      const part = {
        componentName: name,
        props: { className: 'layout-part', span: 12 },
      }
      await insert(
        page,
        within ? { componentName: within, props: {}, children: [part] } : part,
      )
      const target = frame.locator(`${pageSelector(runtime)} .layout-part`)
      await expect(target).toBeVisible()
      await drag(page, button, target)
      await expect
        .poll(async () =>
          (await nodesOf(page, button)).map((node) => node.parent),
        )
        .toEqual([name])
      await expect(target.locator('button')).toBeVisible()
    })
  expect(errors).toEqual([])
})
