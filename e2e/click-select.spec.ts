import type { Frame, Page } from '@playwright/test'
import type { Runtime } from './designer'
import {
  clearPage,
  expect,
  insert,
  isVue,
  nodesOf,
  openDesigner,
  pageSelector,
  showPanel,
  test,
} from './designer'

/** Components with nothing to click on the canvas, and why. */
const CLOSED = 'in a popup that is closed'
const DATA = 'its parent reads it as data and renders no element of it'
const SCROLLED = 'shows once the page is scrolled'
const SLOT = 'shows its slot only, a node of its own'
const NOTHING_TO_CLICK: Record<Runtime, Record<string, string>> = {
  vue2: {
    ABackTop: SCROLLED,
    ADescriptionsItem: DATA,
    AMentionsOption: CLOSED,
    ASelectOptGroup: CLOSED,
    ASelectOption: CLOSED,
    ATableColumn: DATA,
    ATableColumnGroup: DATA,
    ATreeSelectTreeNode: CLOSED,
    ElBacktop: SCROLLED,
    ElDescriptionsItem: DATA,
    ElOption: CLOSED,
    ElPopconfirm: SLOT,
    ElPopover: SLOT,
    ElTableColumn: DATA,
    VanDropdownItem: CLOSED,
    VanPopover: SLOT,
  },
  vue3: {
    ABackTop: SCROLLED,
    ADescriptionsItem: DATA,
    AMentionsOption: CLOSED,
    ASelectOptGroup: CLOSED,
    ASelectOption: CLOSED,
    ATableColumn: DATA,
    ATableColumnGroup: DATA,
    ATreeNode: DATA,
    ATreeSelectNode: CLOSED,
    ElBacktop: SCROLLED,
    ElDescriptionsItem: DATA,
    ElOption: CLOSED,
    ElOptionGroup: CLOSED,
    ElPopconfirm: SLOT,
    ElPopover: SLOT,
    ElTableColumn: DATA,
    VanBackTop: SCROLLED,
    VanDropdownItem: CLOSED,
    VanPopover: SLOT,
    VanWatermark: 'takes no mouse events',
  },
  react: {
    'Table.Column': DATA,
    'Table.ColumnGroup': DATA,
  },
}

/** Props of components whose snippet shows nothing without them. */
const CONTENT: Record<string, object> = {
  ACardMeta: { title: 'title' },
  ADirectoryTree: { treeData: [{ key: 'a', title: 'a' }] },
  AListItemMeta: { title: 'title' },
  ATour: { steps: [{ title: 'step' }] },
  ATree: { treeData: [{ key: 'a', title: 'a' }] },
  ATreeDirectoryTree: { treeData: [{ key: 'a', title: 'a' }] },
  ElDescriptions: { title: 'title' },
  ElPagination: { total: 50 },
  ElSegmented: { options: ['a', 'b'] },
  ElTabPane: { name: 'a' },
  ElStatistic: { title: 'title', value: 1 },
  VanHighlight: { sourceString: 'text', keywords: 'text' },
  VanNotify: { value: true, show: true },
  VanNumberKeyboard: { show: true },
  VanShareSheet: {
    options: [{ name: 'Link', icon: 'link' }],
    'v-model': true,
  },
  VanSkeleton: { row: 3 },
  VanTextEllipsis: { content: 'text' },
  VanToast: { message: 'text', show: true },
  Listy: {
    items: [{ key: 'a' }],
    rowKey: 'key',
    itemRender: { type: 'JSFunction', value: '() => "item"' },
  },
  Masonry: {
    items: [{ key: 'a', data: 'a' }],
    itemRender: { type: 'JSFunction', value: '() => "item"' },
  },
  Tour: { steps: [{ title: 'step' }] },
}

/** Parents whose snippet shows its data, or a collapsed row, instead of their children. */
const PARENTS: Record<string, object> = {
  AMenu: { componentName: 'AMenu', props: { mode: 'inline' } },
  ATree: { componentName: 'ATree', props: {} },
  ElMenu: { componentName: 'ElMenu', props: {} },
  ElSkeleton: { componentName: 'ElSkeleton', props: { loading: false } },
  ElTabs: { componentName: 'ElTabs', props: { value: 'a', modelValue: 'a' } },
  'Radio.Group': { componentName: 'Radio.Group', props: {} },
}

/**
 * Overlays whose mask is another Vue root beside them, which nothing ties to
 * them: the panel to click instead.
 */
const PANEL: Partial<Record<Runtime, Record<string, string>>> = {
  vue2: {
    VanActionSheet: '.van-popup',
    VanDialog: '.van-dialog',
    VanShareSheet: '.van-popup',
  },
}

/** Components clicked without the children of their snippet, and why. */
const WITHOUT_CHILDREN: Record<string, string> = {
  VanIndexBar: 'they cover its box, its letter bar is fixed outside it',
}

/** The props opening an overlay, whichever it has. */
const OPEN = [
  'v-model:show',
  'v-model:open',
  'v-model',
  'visible',
  'open',
  'show',
]

interface Component {
  name: string
  /** The parents it is restricted to, from the outermost. */
  parents: object[]
  /** Its snippet, opened when it is an overlay, without its child nodes. */
  schema: object
  /** The child nodes of its snippet. */
  children: object[]
}

/** The components of the groups that have a snippet. */
function components(page: Page, groups: string[]): Promise<Component[]> {
  return page.evaluate(
    ([groups, OPEN, CONTENT, PARENTS]) => {
      const metas = window.LowCodeEngine.material.getComponentMetasMap()
      const metadata = (name: string) => metas.get(name)?.getMetadata()
      const snippet = (name: string) => {
        const { configure, snippets } = metadata(name)
        const { children, ...schema } = snippets[0].schema
        const names = (configure?.props ?? []).map((prop: any) => prop.name)
        const open =
          configure?.component?.isModal &&
          OPEN.find((prop) => names.includes(prop))
        const nodes = Array.isArray(children)
        return {
          schema: {
            ...schema,
            props: {
              ...schema.props,
              ...CONTENT[name],
              ...(open && { [open]: true }),
            },
            ...(!nodes && children != null && { children }),
          },
          children: nodes ? children : [],
        }
      }
      const parentsOf = (name: string): object[] => {
        const parent =
          metadata(name).configure?.component?.nestingRule?.parentWhitelist?.[0]
        return metadata(parent)?.snippets?.length
          ? [...parentsOf(parent), PARENTS[parent] ?? snippet(parent).schema]
          : []
      }
      return [...metas.keys()]
        .filter((name: string) => {
          const { group, configure, snippets } = metadata(name)
          const [parent] =
            configure?.component?.nestingRule?.parentWhitelist ?? []
          // Groups are compared by their Chinese text (i18n or plain)
          return (
            groups.includes(group?.['zh-CN'] ?? group) &&
            snippets?.length &&
            // renders inside a slot of its main component only
            parent !== 'Slot' &&
            metadata(parent)?.configure?.component?.nestingRule
              ?.parentWhitelist?.[0] !== 'Slot'
          )
        })
        .map((name: string) => ({
          name,
          parents: parentsOf(name),
          ...snippet(name),
        }))
    },
    [groups, OPEN, CONTENT, PARENTS] as const,
  )
}

/** Inserts a node into another one, or the page; returns its id. */
const insertInto = (page: Page, schema: object, parent?: string) =>
  page.evaluate(
    ([schema, parent]) => {
      const doc = window.LowCodeEngine.project.currentDocument
      const target = parent ? doc.getNodeById(parent) : doc.root
      return doc.insertNode(target, schema)?.id as string
    },
    [schema, parent] as const,
  )

/** Waits for the canvas to rest: its elements stay where they are. */
async function settle(page: Page, frame: Frame) {
  const layout = () =>
    frame.evaluate(() =>
      [...document.body.querySelectorAll('*')]
        .map((element) => {
          const { x, y, width, height } = element.getBoundingClientRect()
          return [x, y, width, height].map(Math.round).join()
        })
        .join(';'),
    )
  let before = await layout()
  let still = 0
  for (let t = 0; t < 3000 && still < 3; t += 100) {
    await page.waitForTimeout(100)
    const now = await layout()
    still = now === before ? still + 1 : 0
    before = now
  }
}

/** Remembers the elements of the canvas as those of a kind. */
const mark = (frame: Frame, kind: 'others' | 'own') =>
  frame.evaluate((kind) => {
    const marks = ((window as any).e2eMarks ??= {})
    const known: Set<Element> | undefined =
      kind === 'own' ? marks.others : undefined
    marks[kind] = new Set(
      [...document.body.querySelectorAll('*')].filter(
        (element) => !known?.has(element),
      ),
    )
  }, kind)

/**
 * Points of the canvas showing the component's own elements, which came with
 * it, before its children; one for each element hit. Inside its panel, if given.
 */
const ownPoints = (frame: Frame, panel?: string) =>
  frame.evaluate((panel) => {
    const own: Set<Element> = (window as any).e2eMarks.own
    const inside = [0.5, 0.25, 0.75, 0.05, 0.95]
    const points = new Map<Element, { x: number; y: number }>()
    for (const element of document.body.querySelectorAll('*')) {
      if (!own.has(element)) continue
      const { x, y, width, height } = element.getBoundingClientRect()
      for (const v of inside)
        for (const h of inside) {
          const point = {
            x: Math.floor(x + width * h),
            y: Math.floor(y + height * v),
          }
          const hit = document.elementFromPoint(point.x, point.y)
          if (!hit || (panel && !hit.closest(panel))) continue
          if (own.has(hit) && !points.has(hit)) points.set(hit, point)
        }
    }
    return [...points.values()]
  }, panel)

/** Clicks a point of the canvas; returns where it is on the page. */
async function clickCanvas(page: Page, point: { x: number; y: number }) {
  const canvas = await page
    .locator('iframe.lc-simulator-content-frame')
    .boundingBox()
  if (!canvas) throw new Error('No canvas')
  await page.mouse.click(canvas.x + point.x, canvas.y + point.y)
  return { x: canvas.x + point.x, y: canvas.y + point.y }
}

const clearSelection = (page: Page) =>
  page.evaluate(() =>
    window.LowCodeEngine.project.currentDocument.selection.clear(),
  )

/** The selected nodes. */
const selected = (page: Page): Promise<{ id: string; name: string }[]> =>
  page.evaluate(() =>
    window.LowCodeEngine.project.currentDocument.selection
      .getNodes()
      .map((node: any) => ({ id: node.id, name: node.componentName })),
  )

/** Repeats a check until it finds nothing wrong, or gives what it found. */
async function wrongAfter(
  page: Page,
  check: () => Promise<string | null>,
  ms = 2000,
) {
  let wrong = await check()
  for (let t = 0; wrong && t < ms; t += 100) {
    await page.waitForTimeout(100)
    wrong = await check()
  }
  return wrong
}

/** What is wrong with selecting a node by clicking a point of the canvas. */
async function tryPoint(
  page: Page,
  id: string,
  point: { x: number; y: number },
): Promise<string | null> {
  await clearSelection(page)
  const at = await clickCanvas(page, point)
  const click = `clicked at ${point.x},${point.y}`
  const wrongNode = await wrongAfter(page, async () => {
    const nodes = await selected(page)
    if (nodes.length === 1 && nodes[0].id === id) return null
    return `${click}, selected ${nodes.map((n) => n.name).join(', ') || 'nothing'}`
  })
  if (wrongNode) return wrongNode
  return wrongAfter(page, async () => {
    const boxes = page.locator('.lc-borders-selecting')
    const count = await boxes.count()
    if (count !== 1) return `${click}, ${count} selection boxes`
    const box = await boxes.boundingBox()
    if (!box || box.width < 3 || box.height < 3)
      return `${click}, a selection box without a size`
    const { x, y, width, height } = box
    const over =
      at.x >= x - 2 &&
      at.x <= x + width + 2 &&
      at.y >= y - 2 &&
      at.y <= y + height + 2
    return over
      ? null
      : `${click}, the selection box elsewhere: ${[x, y, width, height].map(Math.round)} on the page`
  })
}

/** What is wrong with selecting a component by clicking it, if anything. */
async function tryComponent(
  page: Page,
  frame: Frame,
  { parents, schema, children }: Component,
  panel?: string,
): Promise<string | null> {
  let parent: string | undefined
  for (const outer of parents) parent = await insertInto(page, outer, parent)
  await settle(page, frame)
  await mark(frame, 'others')
  const id = await insertInto(page, schema, parent)
  if (!id) return 'not inserted'
  await settle(page, frame)
  await mark(frame, 'own')

  const added: string[] = []
  const addChildren = async () => {
    for (const child of children) added.push(await insertInto(page, child, id))
    if (children.length) await settle(page, frame)
  }
  const stages = [
    addChildren,
    // They cover it: emptied, it shows itself
    async () => {
      await page.evaluate((added) => {
        const doc = window.LowCodeEngine.project.currentDocument
        for (const id of added) doc.getNodeById(id)?.remove()
      }, added)
      await settle(page, frame)
      await mark(frame, 'own')
    },
    // It shows nothing but what it makes of them (the columns of a table)
    async () => {
      await addChildren()
      await mark(frame, 'own')
    },
  ]
  let wrong: string | null = null
  for (const stage of children.length ? stages : [addChildren]) {
    await stage()
    // Its parent may render some of them for it (the header of a tab)
    const points = await ownPoints(frame, panel)
    for (const point of points.slice(0, parents.length ? 10 : 1)) {
      const found = await tryPoint(page, id, point)
      if (!found) return null
      wrong ??= found
    }
    if (wrong && !parents.length) return wrong
  }
  return wrong ?? 'nothing to click'
}

test('selects every component by clicking it', async ({ page, runtime }) => {
  test.setTimeout((isVue(runtime) ? 40 : 20) * 60_000)
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  let frame = await openDesigner(page, runtime)
  await clearPage(page)
  const all = await components(page, [
    '基础元素',
    ...(isVue(runtime)
      ? ['Element 组件', 'Vant 组件', 'Ant Design 组件']
      : ['Ant Design 组件']),
  ])
  expect(all.length).toBeGreaterThan(isVue(runtime) ? 210 : 100)
  const nothing = NOTHING_TO_CLICK[runtime]
  const failed = Object.keys(nothing)
    .filter((name) => !all.some((component) => component.name === name))
    .map((name) => `${name}: not a component`)
  for (const component of all) {
    errors.length = 0
    const wrong = await tryComponent(
      page,
      frame,
      component.name in WITHOUT_CHILDREN
        ? { ...component, children: [] }
        : component,
      PANEL[runtime]?.[component.name],
    ).catch((error: Error) => error.message)
    if (component.name in nothing) {
      if (!wrong) failed.push(`${component.name}: can be clicked now`)
    } else if (wrong) {
      failed.push(
        `${component.name}: ${[wrong, ...errors].join('; ').slice(0, 300)}`,
      )
    }
    await page.mouse.move(0, 0)
    if (wrong) frame = await openDesigner(page, runtime)
    await clearPage(page)
    await settle(page, frame)
  }
  expect(failed).toEqual([])
})

/** Components giving their ref the element of their child. */
for (const name of ['Tooltip', 'Popover', 'Popconfirm', 'Dropdown', 'Affix'])
  test(`selects the child of a component: ${name}`, { tag: '@react' }, async ({
    page,
    runtime,
  }) => {
    const frame = await openDesigner(page, runtime)
    await clearPage(page)
    await insert(page, {
      componentName: name,
      props: { title: 'title' },
      children: [{ componentName: 'Button', children: 'Child' }],
    })
    const button = frame.locator(`${pageSelector(runtime)} button`)
    await settle(page, frame)
    await clearSelection(page)
    const rect = await button.boundingBox()
    if (!rect) throw new Error('No button')
    await page.mouse.click(rect.x + rect.width / 2, rect.y + rect.height / 2)
    await expect
      .poll(async () => (await selected(page)).map((node) => node.name))
      .toEqual(['Button'])
    const box = page.locator('.lc-borders-selecting')
    await expect(box).toHaveCount(1)
  })

/** Overlays of React: where the dropped component lands, with and without children. */
for (const [name, panel] of [
  ['Modal', '.ant-modal-body'],
  ['Drawer', '.ant-drawer-body'],
])
  for (const children of [[], [{ componentName: 'Divider' }]])
    test(`drops into an open ${name} with ${children.length} children`, {
      tag: '@react',
    }, async ({ page, runtime }) => {
      const frame = await openDesigner(page, runtime)
      await clearPage(page)
      // A page behind it that takes drops as well
      await insert(page, {
        componentName: 'div',
        props: { style: { height: 700 } },
      })
      await insert(page, {
        componentName: name,
        props: { open: true, title: 'title' },
        children,
      })
      await expect(frame.locator(panel)).toBeVisible()
      await settle(page, frame)
      await showPanel(page, 'componentsPane')
      const pane = page.locator('.lowcode-component-panel')
      await pane.getByPlaceholder('搜索组件').fill('Button')
      await expect(pane.locator('.lowcode-component-tabs')).toHaveCount(0)
      // Debounced, the results first keep the categories without a match
      await expect(
        pane
          .locator('.lowcode-component-category')
          .filter({ hasNot: page.locator('.snippet') }),
      ).toHaveCount(0)
      await pane.locator('.snippet[data-id="Button_0"]').hover()
      await page.mouse.down()
      const body = await frame.locator(panel).boundingBox()
      const canvas = await page
        .locator('iframe.lc-simulator-content-frame')
        .boundingBox()
      if (!body || !canvas) throw new Error('Nowhere to drop')
      const x = body.x + body.width / 2
      const y = body.y + body.height / 2
      await page.mouse.move(x, y + 5, { steps: 10 })
      await page.mouse.move(x, y, { steps: 5 })
      const marker = page.locator('.lc-insertion')
      await expect(marker).toBeVisible()
      // The marker is a line of a child, or the box of the overlay when empty
      const box = await marker.boundingBox()
      const outer = children.length ? body : canvas
      expect(box?.x).toBeGreaterThanOrEqual(outer.x - 4)
      expect(box?.y).toBeGreaterThanOrEqual(outer.y - 4)
      expect((box?.x ?? 0) + (box?.width ?? 0)).toBeLessThanOrEqual(
        outer.x + outer.width + 4,
      )
      expect((box?.y ?? 0) + (box?.height ?? 0)).toBeLessThanOrEqual(
        outer.y + outer.height + 4,
      )
      await page.mouse.up()
      await expect
        .poll(async () =>
          (await nodesOf(page, 'Button')).map((node) => node.parent),
        )
        .toEqual([name])
      await expect(frame.locator(`${panel} .ant-btn`)).toBeVisible()
    })
