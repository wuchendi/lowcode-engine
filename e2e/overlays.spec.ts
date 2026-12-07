import type { Frame, Locator, Page } from '@playwright/test'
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

/** A container opening in an overlay. */
interface Overlay {
  name: string
  /** What tells it from another of the same name. */
  variant?: string
  /** The prop opening it. */
  open: string
  props?: object
  /** Its element on the canvas around its children. */
  panel: string
  /** Its element at whose upper left corner no child is, if not the panel. */
  own?: string
  /** Where to drop into it empty, if its meta opts out of the placeholder. */
  empty?: string
  /** The props leaving the page behind it free. */
  free?: object
}

/** Space around the children. */
const padded = { style: { padding: '24px', minHeight: '200px', width: '60%' } }

const antd = (prefix: string, modal: string, drawer: string): Overlay[] => [
  {
    name: `${prefix}Modal`,
    open: modal,
    props: { title: 'Title' },
    panel: '.ant-modal-body',
    own: '.ant-modal-title',
  },
  {
    name: `${prefix}Drawer`,
    open: drawer,
    props: { title: 'Title' },
    panel: '.ant-drawer-body',
    own: '.ant-drawer-title',
    free: { mask: false, width: 200 },
  },
]
const element = (open: string): Overlay[] => [
  { name: 'ElDialog', open, panel: '.el-dialog' },
  {
    name: 'ElDialog',
    open,
    variant: 'in the body',
    props: { appendToBody: true },
    panel: '.el-dialog',
  },
  { name: 'ElDrawer', open, panel: '.el-drawer' },
  {
    name: 'ElDrawer',
    open,
    variant: 'in the body',
    props: { appendToBody: true },
    panel: '.el-drawer',
  },
]
const popover = (open: string, trigger: string): Overlay => ({
  name: 'ElPopover',
  open,
  props: {
    title: 'Title',
    trigger,
    width: 200,
    reference: {
      type: 'JSSlot',
      value: [{ componentName: 'ElButton', children: 'Reference' }],
    },
  },
  panel: '.el-popover',
  empty: '.el-popover',
})
const vant = (open: string, teleport: object): Overlay[] => [
  {
    name: 'VanPopup',
    open,
    props: padded,
    panel: '.van-popup',
    free: { overlay: false },
  },
  {
    name: 'VanPopup',
    open,
    variant: 'in the body',
    props: { ...padded, ...teleport },
    panel: '.van-popup',
    free: { overlay: false },
  },
  {
    name: 'VanDialog',
    open,
    props: { title: 'Title' },
    panel: '.van-dialog',
    empty: '.van-dialog__header',
  },
  {
    name: 'VanActionSheet',
    open,
    props: { title: 'Title' },
    panel: '.van-action-sheet',
  },
  {
    name: 'VanOverlay',
    open: 'show',
    props: { style: { padding: '24px' } },
    panel: '.van-overlay',
  },
]
const OVERLAYS: Record<Runtime, Overlay[]> = {
  vue2: [
    ...antd('A', 'v-model', 'visible'),
    ...element('visible'),
    ...vant('v-model', { getContainer: 'body' }),
    popover('v-model', 'manual'),
  ],
  vue3: [
    ...antd('A', 'v-model:open', 'v-model:open'),
    ...element('v-model'),
    ...vant('v-model:show', { teleport: 'body' }),
    popover('v-model:visible', 'click'),
  ],
  react: antd('', 'open', 'open'),
}

/** A block of the runtime's materials. */
const blockOf = (runtime: Runtime) => (isVue(runtime) ? 'ElAlert' : 'Alert')
const blockSelector = (runtime: Runtime) =>
  isVue(runtime) ? '.el-alert' : '.ant-alert'
const block = (runtime: Runtime, title: string) => ({
  componentName: blockOf(runtime),
  props: { title },
})

interface Point {
  x: number
  y: number
}

/** The box of an element once it rests (overlays open with a transition). */
async function boxOf(target: Locator) {
  let last = ''
  await expect(async () => {
    const box = JSON.stringify(await target.boundingBox())
    const rests = box !== 'null' && box === last
    last = box
    expect(rests).toBe(true)
  }).toPass({ intervals: [300] })
  return JSON.parse(last) as Point & { width: number; height: number }
}

const centerOf = async (target: Locator): Promise<Point> => {
  const { x, y, width, height } = await boxOf(target)
  return { x: x + width / 2, y: y + height / 2 }
}

/** Takes a component of the components pane with the mouse. */
async function take(page: Page, name: string) {
  await showPanel(page, 'componentsPane')
  const pane = page.locator('.lowcode-component-panel')
  await pane.getByPlaceholder('搜索组件').fill(name)
  await expect(pane.locator('.lowcode-component-tabs')).toHaveCount(0)
  await expect(
    pane
      .locator('.lowcode-component-category')
      .filter({ hasNot: page.locator('.snippet') }),
  ).toHaveCount(0)
  await pane.locator(`.snippet[data-id="${name}_0"]`).hover()
  await page.mouse.down()
}

/**
 * Drops what the mouse holds at a point; the marker must be around the point
 * (an empty container), or inside an element.
 */
async function drop(page: Page, { x, y }: Point, where?: 'around' | Locator) {
  await page.mouse.move(x, y + 8, { steps: 10 })
  await page.mouse.move(x, y, { steps: 5 })
  const marker = page.locator('.lc-insertion')
  await expect(marker).toBeVisible()
  if (where === 'around') {
    await expect(async () => {
      const box = await marker.boundingBox()
      if (!box) throw new Error('No marker')
      const text = JSON.stringify({ box, x, y })
      expect(x >= box.x && x <= box.x + box.width, text).toBe(true)
      expect(y >= box.y && y <= box.y + box.height, text).toBe(true)
    }).toPass({ timeout: 5000 })
  } else if (where) {
    const outer = await boxOf(where)
    await expect(async () => {
      const inner = await marker.boundingBox()
      if (!inner) throw new Error('No marker')
      const boxes = JSON.stringify({ inner, outer })
      // the marker of an index is a line on the edge of a child
      const slack = 4
      expect(inner.x, boxes).toBeGreaterThanOrEqual(outer.x - slack)
      expect(inner.y, boxes).toBeGreaterThanOrEqual(outer.y - slack)
      expect(inner.x + inner.width, boxes).toBeLessThanOrEqual(
        outer.x + outer.width + slack,
      )
      expect(inner.y + inner.height, boxes).toBeLessThanOrEqual(
        outer.y + outer.height + slack,
      )
    }).toPass({ timeout: 5000 })
  }
  await page.mouse.up()
}

/** The id and title of the children of the only node of `name`. */
const childrenOf = (page: Page, name: string) =>
  page.evaluate((name) => {
    const doc = window.LowCodeEngine.project.currentDocument
    const result: { id: string; title: unknown }[] = []
    doc.nodesMap.forEach((node: any) => {
      if (node.componentName === name)
        node.children.forEach((child: any) =>
          result.push({ id: child.id, title: child.getPropValue('title') }),
        )
    })
    return result
  }, name)

const selected = (page: Page) =>
  page.evaluate(() =>
    window.LowCodeEngine.project.currentDocument.selection
      .getNodes()
      .map((node: { componentName: string }) => node.componentName),
  )

async function openOverlay(
  page: Page,
  runtime: Runtime,
  overlay: Overlay,
  children: object[] = [],
  props: object = {},
) {
  const { name, open } = overlay
  const frame = await openDesigner(page, runtime)
  await clearPage(page)
  await insert(page, block(runtime, 'page'))
  await expect(
    frame.locator(`${pageSelector(runtime)} ${blockSelector(runtime)}`),
  ).toBeVisible()
  await insert(page, {
    componentName: name,
    props: { ...overlay.props, ...props, [open]: true },
    children,
  })
  return frame
}

const panelOf = (frame: Frame, { panel }: Overlay) =>
  frame.locator(`${panel}:visible`)

const titleOf = ({ name, variant }: Overlay) =>
  variant ? `${name} ${variant}` : name

// Vue 2 and Vue 3 have the same ones
for (const framework of ['vue2', 'react'] as const)
  for (const listed of OVERLAYS[framework]) {
    const title = titleOf(listed)
    const tag = framework === 'react' ? '@react' : '@vue'
    const overlayOf = (runtime: Runtime) =>
      OVERLAYS[runtime].find((other) => titleOf(other) === title) as Overlay
    const { name } = listed

    test(`drops into an open overlay: ${title}`, {
      tag,
    }, async ({ page, runtime }) => {
      const overlay = overlayOf(runtime)
      const { open, own, empty = '.lc-container-placeholder' } = overlay
      const component = blockOf(runtime)
      const frame = await openOverlay(page, runtime, overlay)
      const panel = panelOf(frame, overlay)
      const blocks = panel.locator(blockSelector(runtime))
      const point = await centerOf(frame.locator(`${empty}:visible`))

      await take(page, component)
      await drop(page, point, 'around')
      await expect.poll(() => childrenOf(page, name)).toHaveLength(1)
      await expect(blocks).toHaveCount(1)
      const [first] = await childrenOf(page, name)

      // below the first one: the marker is a line at its edge
      const box = await boxOf(blocks)
      await take(page, component)
      await drop(
        page,
        { x: box.x + box.width / 2, y: box.y + box.height - 6 },
        panel,
      )
      await expect.poll(() => childrenOf(page, name)).toHaveLength(2)
      await expect(blocks).toHaveCount(2)
      expect((await childrenOf(page, name))[0]).toEqual(first)

      // its own area
      const area = own ? frame.locator(`${own}:visible`) : panel
      const { x, y } = await boxOf(area)
      await page.mouse.click(x + 4, y + 4)
      await expect.poll(() => selected(page)).toEqual([name])

      // closed: the page
      await page.evaluate(
        ([name, open]) => {
          const { nodesMap } = window.LowCodeEngine.project.currentDocument
          nodesMap.forEach((node: any) => {
            if (node.componentName === name) node.setPropValue(open, false)
          })
        },
        [name, open],
      )
      // a drawer of ant-design-vue 1 stays beside the canvas
      await expect(panel).not.toBeInViewport()
      // what shows a popover may be at the point
      const outside = async () =>
        (await nodesOf(page, component)).filter(({ parent }) => parent !== name)
          .length
      expect(await outside()).toBe(1)
      await take(page, component)
      await drop(page, point)
      await expect.poll(outside).toBe(2)
      expect(await childrenOf(page, name)).toHaveLength(2)
    })

    test(`drops between the children of an open overlay: ${title}`, {
      tag,
    }, async ({ page, runtime }) => {
      const overlay = overlayOf(runtime)
      const frame = await openOverlay(page, runtime, overlay, [
        block(runtime, 'one'),
        block(runtime, 'two'),
      ])
      const panel = panelOf(frame, overlay)
      const two = panel.locator(blockSelector(runtime)).last()
      await expect(two).toContainText('two')
      const { x, y, width } = await boxOf(two)
      await take(page, blockOf(runtime))
      await drop(page, { x: x + width / 2, y: y + 4 }, panel)
      await expect.poll(() => childrenOf(page, name)).toHaveLength(3)
      const titles = (await childrenOf(page, name)).map(({ title }) => title)
      expect([titles[0], titles[2]]).toEqual(['one', 'two'])
    })

    if (listed.free)
      test(`moves a node of the page into an open overlay: ${title}`, {
        tag,
      }, async ({ page, runtime }) => {
        const overlay = overlayOf(runtime)
        const frame = await openOverlay(
          page,
          runtime,
          overlay,
          [],
          overlay.free,
        )
        const panel = panelOf(frame, overlay)
        const to = await centerOf(panel.locator('.lc-container-placeholder'))
        const node = await boxOf(
          frame.locator(`${pageSelector(runtime)} ${blockSelector(runtime)}`),
        )
        await page.mouse.move(node.x + 20, node.y + node.height / 2)
        await page.mouse.down()
        await drop(page, to, 'around')
        await expect
          .poll(() => childrenOf(page, name))
          .toEqual([expect.objectContaining({ title: 'page' })])
        await expect(panel.locator(blockSelector(runtime))).toHaveCount(1)
      })
  }
