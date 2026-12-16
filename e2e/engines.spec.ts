import { readFileSync } from 'node:fs'
import type { Page } from '@playwright/test'
import type { Runtime } from './designer'
import { collectErrors, expect, isVue, PAGE, test, textNode } from './designer'

declare global {
  interface Window {
    LowCodeEngine: any
    LowCodeEngineExt: any
    React: any
    /** Creates and starts an engine in an element of its own. */
    addEngine(name: string): Promise<void>
    engines: Record<string, any>
    /** What the plugins of the engines received, `<engine>:<event>` */
    received: string[]
  }
}

const read = (path: string) =>
  readFileSync(new URL(path, import.meta.url), 'utf8')

/** The canvas files of a runtime, as `apps/designer/src/runtime.ts` has them. */
const simulator = (runtime: Runtime) =>
  isVue(runtime)
    ? [`/runtime/${runtime}/simulator.js`, `/runtime/${runtime}/simulator.css`]
    : ['/runtime/react/simulator.css', '/runtime/react/simulator.js']

/**
 * Opens a page of the designer's origin with the engine's scripts and none of
 * the designer app, to create engines in.
 */
async function openPage(page: Page, runtime: Runtime) {
  const head = read('../apps/designer/index.html')
    .match(/<head>[\s\S]*<\/head>/)![0]
    .replaceAll(/<!--[\s\S]*?-->/g, '')
  await page.route('**/engines.html', (route) =>
    route.fulfill({
      contentType: 'text/html',
      body: `<!DOCTYPE html><html>${head}<body style="margin: 0"></body></html>`,
    }),
  )
  await page.goto('/engines.html')
  await page.evaluate(
    ({ assets, simulatorUrl, vue, text }) => {
      window.engines = {}
      window.received = []
      window.addEngine = async (name) => {
        const container = document.createElement('div')
        container.id = name
        container.style.cssText = 'position: relative; height: 440px'
        document.body.append(container)
        const plugin = window.LowCodeEngine.definePlugin({
          name: 'Probe',
          setup(ctx: any) {
            ctx.events.on('probe:ping', () =>
              window.received.push(`${name}:ping`),
            )
            ctx.hotkey.bind('x', () => window.received.push(`${name}:x`))
            // Follows the models, though built apart from the engine
            const Selected = window.LowCodeEngine.observer(() =>
              window.React.createElement(
                'span',
                { className: 'e2e-selected' },
                ctx.project.currentDocument?.selection.selected.join(),
              ),
            )
            ctx.workbench.add({
              type: 'widget',
              name: 'selected',
              area: 'top',
              content: Selected,
            })
          },
        })
        const engine = window.LowCodeEngine.createEngine({
          container,
          id: name,
          config: { simulatorUrl, enableCondition: true },
          plugins: [window.LowCodeEngineExt.SettersPlugin, plugin],
        })
        window.engines[name] = engine
        if (vue) {
          engine.canvas.setOptions({
            environment: [
              { type: 'jsText', content: 'window.__is_simulator_env__=true;' },
              { type: 'jsUrl', content: vue, id: 'vue' },
            ],
          })
        }
        await engine.start()
        await engine.material.setAssets(structuredClone(assets))
        engine.project.openDocument({
          componentName: 'Page',
          id: `page-${name}`,
          props: { className: 'lce-page' },
          children: [{ ...text, id: `text-${name}` }],
        })
        // What follows is a history step of its own
        engine.project.currentDocument.history.savePoint()
      }
    },
    {
      assets: JSON.parse(
        read(`../apps/designer/src/assets/assets-${runtime}.json`),
      ),
      simulatorUrl: simulator(runtime),
      vue: isVue(runtime) ? `/runtime/${runtime}/vue.js` : undefined,
      text: textNode(runtime, 'before'),
    },
  )
}

const canvas = (page: Page, name: string) =>
  page
    .locator(`#${name}`)
    .frameLocator('iframe.lc-simulator-content-frame')
    .locator(PAGE)

/** What can be seen of an engine from its API. */
const stateOf = (page: Page, name: string) =>
  page.evaluate((name) => {
    const { project, config, workbench } = window.engines[name]
    const doc = project.currentDocument
    return {
      schema: JSON.stringify(project.exportSchema('save')),
      selected: [...doc.selection.selected],
      undo: doc.history.getState(),
      config: config.get('enableCondition'),
      panel: Boolean(workbench.get('own')),
    }
  }, name)

test('two engines on one page do not touch each other', async ({
  page,
  runtime,
}) => {
  const errors = collectErrors(page)
  await openPage(page, runtime)
  await page.evaluate(async () => {
    await window.addEngine('one')
    await window.addEngine('two')
  })
  const [one, two] = [canvas(page, 'one'), canvas(page, 'two')]
  await expect(one).toContainText('before')
  await expect(two).toContainText('before')
  const untouched = await stateOf(page, 'two')

  // Selection: by a click in the canvas
  await one.getByText('before').click()
  await expect
    .poll(async () => (await stateOf(page, 'one')).selected)
    .toEqual(['text-one'])
  await expect(page.locator('#one .e2e-selected')).toHaveText('text-one')
  await expect(page.locator('#two .e2e-selected')).toHaveText('')
  // A setting, by the pane of the engine
  const settings = page.locator('#one .lc-settings-main')
  await expect(settings).toBeVisible()
  await expect(page.locator('#two .lc-settings-main .lc-field')).toHaveCount(0)
  const prop = isVue(runtime) ? 'text' : 'children'
  await page.evaluate((prop) => {
    const { project, config, events, workbench } = window.engines.one
    const doc = project.currentDocument
    doc.getNodeById('text-one').setPropValue(prop, 'after')
    config.set('enableCondition', false)
    workbench.add({
      type: 'panel',
      name: 'own',
      area: 'left',
      content: 'own',
    })
    events.emit('probe:ping')
  }, prop)
  await expect(one).toContainText('after')
  await expect(two).toContainText('before')
  expect(await page.evaluate(() => window.received)).toEqual(['one:ping'])
  expect(await stateOf(page, 'two')).toEqual(untouched)

  // Keys go to the engine used last
  await page.keyboard.press('x')
  expect((await stateOf(page, 'one')).undo & 1).toBe(1)
  await page.keyboard.press('Control+z')
  await expect(one).toContainText('before')
  expect(await stateOf(page, 'two')).toEqual(untouched)

  await two.getByText('before').click()
  await page.keyboard.press('x')
  await page.keyboard.press('Delete')
  await expect(two).not.toContainText('before')
  await expect(one).toContainText('before')
  expect(await page.evaluate(() => window.received)).toEqual([
    'one:ping',
    'one:x',
    'two:x',
  ])

  // One stays as it is when the other goes
  const kept = await stateOf(page, 'one')
  await page.evaluate(() => window.engines.two.dispose())
  await expect(page.locator('#two')).toBeEmpty()
  expect(await stateOf(page, 'one')).toEqual(kept)
  await one.getByText('before').click()
  await page.keyboard.press('Delete')
  await expect(one).not.toContainText('before')
  expect(errors).toEqual([])
})

test('creates and disposes engines without leaving anything', async ({
  page,
  runtime,
}) => {
  const errors = collectErrors(page)
  await page.addInitScript(() => {
    // Only the page: a canvas goes with its listeners
    if (window !== window.top) return
    const listeners = new Map<unknown, Set<string>[]>()
    const { addEventListener, removeEventListener } = EventTarget.prototype
    const targets = [window, document]
    const keyOf = (type: string, options: any) =>
      `${type} ${Boolean(typeof options === 'object' ? options?.capture : options)}`
    EventTarget.prototype.addEventListener = function (
      this: any,
      type: string,
      fn: any,
      options?: any,
    ) {
      const at = targets.indexOf(this ?? window)
      if (at >= 0 && fn) {
        if (!listeners.has(fn)) listeners.set(fn, [new Set(), new Set()])
        listeners.get(fn)![at].add(keyOf(type, options))
      }
      return addEventListener.call(this ?? window, type, fn, options)
    }
    EventTarget.prototype.removeEventListener = function (
      this: any,
      type: string,
      fn: any,
      options?: any,
    ) {
      const at = targets.indexOf(this ?? window)
      if (at >= 0) listeners.get(fn)?.[at].delete(keyOf(type, options))
      return removeEventListener.call(this ?? window, type, fn, options)
    }
    ;(window as any).listenerCount = () => {
      let count = 0
      for (const sets of listeners.values())
        for (const set of sets) count += set.size
      return count
    }
  })
  await openPage(page, runtime)

  const round = async () => {
    await page.evaluate(() => window.addEngine('one'))
    await expect(canvas(page, 'one')).toContainText('before')
    await canvas(page, 'one').getByText('before').click()
    await expect(page.locator('#one .lc-settings-main')).toBeVisible()
    const inUse = await page.evaluate(() => (window as any).listenerCount())
    await page.evaluate(async () => {
      await window.engines.one.dispose()
      document.querySelector('#one')!.remove()
    })
    await expect(page.locator('iframe')).toHaveCount(0)
    const left = await page.evaluate(() => ({
      listeners: (window as any).listenerCount(),
      elements: document.body.childElementCount,
    }))
    expect(inUse).toBeGreaterThan(left.listeners)
    return left
  }
  // React and antd keep what their first use adds to the page
  const first = await round()
  for (let i = 0; i < 9; i++) expect(await round()).toEqual(first)
  expect(errors).toEqual([])
})
