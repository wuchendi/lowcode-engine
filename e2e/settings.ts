import type { Page } from '@playwright/test'
import { clearPage, expect } from './designer'

/** The exported project and the undo state of its current page. */
export function pageState(page: Page) {
  return page.evaluate(() => {
    const { project } = window.LowCodeEngine
    const { history } = project.currentDocument
    return {
      // 1: can undo, 2: can redo, 4: modified
      history: history.getState() as number,
      schema: JSON.parse(JSON.stringify(project.exportSchema())),
    }
  })
}

/** Ids and components of the nodes of the current page, slots included. */
export function pageNodes(page: Page) {
  return page.evaluate(() => {
    const nodes: { id: string; name: string }[] = []
    window.LowCodeEngine.project.currentDocument.nodesMap.forEach((node: any) =>
      nodes.push({ id: node.id, name: node.componentName }),
    )
    return nodes
  })
}

/**
 * Selects a node unless `select` is off, opens every tab of the settings with
 * the groups in it, and returns the number of fields seen.
 */
export function lookAtSettings(page: Page, id: string, select = true) {
  return page.evaluate(
    async ({ id, select }) => {
      const doc = window.LowCodeEngine.project.currentDocument
      const frames = async () => {
        for (let i = 0; i < 2; i++) await new Promise(requestAnimationFrame)
      }
      // the pane follows, on a slow machine many frames later
      const until = async (what: string, done: () => boolean | undefined) => {
        const end = Date.now() + 10_000
        while (!done()) {
          if (Date.now() > end) throw new Error(what)
          await new Promise(requestAnimationFrame)
        }
      }
      const pane = () => {
        const element = document.querySelector('.lc-settings-main')
        if (!element) throw new Error(`No settings of ${id}`)
        return element
      }
      const closed = () =>
        [
          ...pane().querySelectorAll<HTMLElement>(
            '.lc-settings-tab-pane .ant-collapse-item:not(.ant-collapse-item-active) > .ant-collapse-header',
          ),
        ].find((header) => header.offsetParent)
      if (select && doc.selection.selected.join() !== id) {
        // the settings of another node are other elements
        const shown = document.querySelector(
          '.lc-settings-main .ant-tabs-tabpane-active > *',
        )
        doc.getNodeById(id).select()
        await until(
          `The settings do not follow to ${id}`,
          () => !shown?.isConnected,
        )
      }
      await frames()
      if (doc.selection.selected.join() !== id)
        throw new Error(`${id} is not selected`)
      let fields = 0
      const tabs = () => [
        ...pane().querySelectorAll<HTMLElement>('.ant-tabs-nav .ant-tabs-tab'),
      ]
      const count = tabs().length
      for (let i = 0; i < count; i++) {
        const tab = tabs()[i]
        tab.click()
        await until(`Tab ${tab.innerText} did not open`, () =>
          tabs()[i]?.classList.contains('ant-tabs-tab-active'),
        )
        await frames()
        // an opened group leaves the list, and may show another one
        for (let header = closed(), n = 0; header; header = closed()) {
          if (n++ > 100) throw new Error(`${header.innerText} did not open`)
          const group = header.parentElement
          header.click()
          await until(
            `${header.innerText} did not open`,
            () =>
              !group?.isConnected ||
              group.classList.contains('ant-collapse-item-active'),
          )
          await frames()
        }
        fields += [
          ...pane().querySelectorAll<HTMLElement>(
            '.lc-settings-tab-pane .lc-field',
          ),
        ].filter((field) => field.offsetParent).length
      }
      return fields
    },
    { id, select },
  )
}

/**
 * Expects looking at the settings of every node to change nothing, and returns
 * the components looked at.
 */
export async function expectLookingChangesNothing(page: Page) {
  // the changes of the last second are one step of the history
  await page.waitForTimeout(1200)
  // from a saved page on, any further step of the history shows in its state
  await page.evaluate(() =>
    window.LowCodeEngine.project.currentDocument.history.savePoint(),
  )
  const before = await pageState(page)
  const nodes = await pageNodes(page)
  let fields = 0
  for (const { id, name } of nodes) {
    fields += await lookAtSettings(page, id)
    expect(await pageState(page), name).toEqual(before)
  }
  expect(fields).toBeGreaterThan(0)
  // nor later
  await page.waitForTimeout(1200)
  const names = [...new Set(nodes.map(({ name }) => name))]
  expect(await pageState(page), names.join(', ')).toEqual(before)
  return names
}

interface Snippet {
  name: string
  schema: object
}

/** A component that goes into a slot of another one. */
const SLOTS: Record<string, [parent: string, slot: string]> = {
  ElDropdownMenu: ['ElDropdown', 'dropdown'],
}

/**
 * Every snippet of the components pane, inside the component it belongs to if
 * it has one.
 */
export function allSnippets(page: Page): Promise<Snippet[]> {
  return page.evaluate((slots) => {
    const metas = window.LowCodeEngine.material.getComponentMetasMap()
    const inParent = (name: string, schema: any): any => {
      if (slots[name]) {
        const [parent, slot] = slots[name]
        return {
          componentName: parent,
          props: { [slot]: { type: 'JSSlot', value: [schema] } },
        }
      }
      const parents = metas.get(name)?.getMetadata().configure?.component
        ?.nestingRule?.parentWhitelist
      if (!Array.isArray(parents) || !parents.length) return schema
      const parent = metas.get(parents[0])?.getMetadata()
      return inParent(parents[0], {
        componentName: parents[0],
        props: parent?.snippets?.[0]?.schema.props ?? {},
        children: [schema],
      })
    }
    const out: { name: string; schema: object }[] = []
    for (const [name, meta] of metas) {
      for (const { schema } of meta.getMetadata().snippets ?? []) {
        out.push({ name, schema: inParent(name, schema) })
      }
    }
    return out
  }, SLOTS)
}

/** The page with the snippets in it. */
export async function insertSnippets(page: Page, snippets: Snippet[]) {
  await clearPage(page)
  await page.evaluate((snippets) => {
    const doc = window.LowCodeEngine.project.currentDocument
    for (const { name, schema } of snippets) {
      const node = doc.insertNode(doc.root, schema, undefined, true)
      if (!node) throw new Error(`${name} was not inserted`)
    }
  }, snippets)
}
