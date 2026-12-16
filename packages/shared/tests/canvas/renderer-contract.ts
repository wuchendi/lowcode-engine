import { afterEach, describe, expect, it, vi } from 'vitest'
import type { CanvasHost, CanvasRenderer, CanvasState } from '../../src/canvas'
import type { StubNodeFlags, StubSchema } from './stub-host'
import { createStubDocument, createStubHost } from './stub-host'

const globals = window as unknown as Record<string, unknown>

const expression = (value: string) => ({ type: 'JSExpression', value })
const page = (...children: object[]): StubSchema => ({
  componentName: 'Page',
  id: 'page',
  children,
})
const text = (id: string, children: unknown) => ({
  componentName: 'p',
  id,
  props: { className: id },
  children,
})

/** What the designer relies on, checked against a canvas in a stub designer. */
export function describeCanvasRenderer(
  create: (host: CanvasHost) => CanvasRenderer,
  /** A component of the framework rendering `<b class="lib-box">`. */
  Box: unknown,
) {
  let renderer: CanvasRenderer | undefined

  async function show(
    schema: StubSchema,
    state: Partial<CanvasState> = {},
    flags: Record<string, StubNodeFlags> = {},
  ) {
    const doc = createStubDocument({
      id: 'doc',
      fileName: 'index',
      schema,
      flags,
    })
    const other = createStubDocument({
      id: 'other',
      fileName: 'other',
      schema: page(text('b', 'other page')),
    })
    const host = createStubHost({
      documents: [doc, other],
      currentDocument: doc,
      ...state,
    })
    const canvas = create(host)
    renderer = canvas
    // As the designer, which waits for the frame to load
    await new Promise((resolve) => setTimeout(resolve))
    canvas.render()
    return { doc, other, host, canvas }
  }
  const $ = (selector: string) =>
    document.body.querySelector<HTMLElement>(selector)!
  const textOf = (selector: string) => $(selector)?.textContent
  const shows = (selector: string, value: string) =>
    vi.waitFor(() => expect(textOf(selector)).toBe(value))

  afterEach(() => {
    renderer?.dispose()
    renderer = undefined
    document.body.innerHTML = ''
    Reflect.deleteProperty(globals, 'ContractLib')
  })

  describe('canvas renderer contract', () => {
    it('shows the current document, and the next one', async () => {
      const { host, other, canvas } = await show(page(text('a', 'first page')))
      await shows('.a', 'first page')
      canvas.render()
      await shows('.a', 'first page')

      host.state.currentDocument = other
      await shows('.b', 'other page')
      expect($('.a')).toBeNull()
    })

    it('reports the instances of the nodes and finds them back', async () => {
      const { host, doc, canvas } = await show(
        page({
          componentName: 'div',
          id: 'outer',
          props: { className: 'outer' },
          children: [text('a', 'x')],
        }),
      )
      await shows('.a', 'x')
      const reported = (id: string) =>
        host.setInstances.mock.calls.filter(([, nodeId]) => nodeId === id).pop()
      await vi.waitFor(() => expect(reported('a')?.[2]).toHaveLength(1))
      expect(reported('a')?.[0]).toBe('doc')
      const [instance] = reported('a')![2]!
      expect(canvas.findDOMNodes(instance)).toEqual([$('.a')])
      for (const from of [instance, $('.a')]) {
        expect(canvas.getClosestNodeInstance(from)).toMatchObject({
          docId: 'doc',
          nodeId: 'a',
        })
        const outer = canvas.getClosestNodeInstance(from, 'outer')!
        expect(outer.nodeId).toBe('outer')
        expect(canvas.findDOMNodes(outer.instance)).toEqual([$('.outer')])
        expect(canvas.getClosestNodeInstance(from, 'none')).toBeNull()
      }
      expect(canvas.getClientRects($('.a'))).toHaveLength(1)

      doc.update(page())
      await vi.waitFor(() => expect($('.a')).toBeNull())
      await vi.waitFor(() => expect(reported('a')?.[2] ?? []).toEqual([]))
    })

    it('follows the nodes, and on `rerender` a silent change', async () => {
      const { doc, canvas } = await show(page(text('a', 'one')))
      await shows('.a', 'one')
      doc.update(page(text('a', 'two')))
      await shows('.a', 'two')
      doc.schema = page(text('a', 'three'))
      canvas.rerender()
      await shows('.a', 'three')
    })

    it('gives the pages the context of the project', async () => {
      const { host, canvas } = await show(
        page(
          text('a', expression('this.constants.name')),
          text('b', expression('this.utils.twice(this.constants.name)')),
          text('c', expression('this.utils.helper()')),
          text('d', expression('this.i18n("hello")')),
        ),
        {
          constants: { name: 'x' },
          utils: [
            {
              name: 'twice',
              type: 'function',
              content: { type: 'JSFunction', value: '(v) => v + v' },
            },
          ],
          appHelper: { utils: { helper: () => 'helped' } },
          messages: { 'zh-CN': { hello: '你好' }, 'en-US': { hello: 'Hello' } },
        },
      )
      await shows('.a', 'x')
      expect(['.b', '.c', '.d'].map(textOf)).toEqual(['xx', 'helped', '你好'])

      host.state.locale = 'en-US'
      await shows('.d', 'Hello')
      host.state.messages = { 'en-US': { hello: 'Hi' } }
      await shows('.d', 'Hi')
      host.state.constants = { name: 'y' }
      canvas.rerender()
      await shows('.b', 'yy')
    })

    it('builds the components of the libraries', async () => {
      const box = { package: 'lib', exportName: 'Box', destructuring: true }
      const { host, canvas } = await show(
        page({ componentName: 'Box', id: 'box' }),
      )
      expect(canvas.getComponent('Box')).toBeNull()

      host.state.libraryMap.lib = 'ContractLib'
      host.state.componentsMap = { Box: box }
      globals.ContractLib = Promise.resolve({ Box })
      await canvas.loadAsyncLibrary({
        lib: { library: 'ContractLib', async: true },
      })
      expect(canvas.getComponent('Box')).toBeTruthy()
      expect(canvas.components.Box).toBeTruthy()
      await vi.waitFor(() => expect($('.lib-box')).toBeTruthy())
    })

    it('loads assets, then builds the components', async () => {
      const { host, canvas } = await show(page())
      host.state.libraryMap.lib = 'ContractLib'
      host.state.componentsMap = {
        Box: { package: 'lib', exportName: 'Box', destructuring: true },
      }
      expect(canvas.getComponent('Box')).toBeNull()
      globals.ContractLib = { Box }
      await canvas.load({ type: 'cssText', content: '.contract{top:0}' })
      expect(document.head.textContent).toContain('.contract{top:0}')
      expect(canvas.getComponent('Box')).toBeTruthy()
    })

    it('shows where to drop into an empty container', async () => {
      const container = (id: string) => ({
        componentName: 'div',
        id,
        props: { className: id },
      })
      const { host } = await show(
        page(container('open'), container('locked'), container('plain')),
        {},
        {
          open: { isContainer: true },
          locked: { isContainer: true, isLocked: true },
          plain: { isContainer: true, noPlaceholder: true },
        },
      )
      await vi.waitFor(() =>
        expect($('.open .lc-container-placeholder')).toBeTruthy(),
      )
      expect($('.open .lc-container-locked')).toBeNull()
      expect($('.locked .lc-container-locked')).toBeTruthy()
      expect($('.plain .lc-container-placeholder')).toBeNull()

      // In the language of the designer, whatever that of the pages is
      const english = 'Drag and drop components or templates here'
      host.state.locale = 'en-US'
      await new Promise((resolve) => setTimeout(resolve))
      expect(textOf('.open')).not.toBe(english)
      host.state.designerLocale = 'en-US'
      await shows('.open', english)
    })

    it('shows a drag, and stops the selection of text', async () => {
      const { canvas } = await show(page())
      const root = document.documentElement.classList
      canvas.setDragging('move')
      expect([...root]).toContain('lc-cursor-dragging')
      expect([...root]).not.toContain('lc-cursor-copy')
      canvas.setDragging('copy')
      expect([...root]).toContain('lc-cursor-copy')
      canvas.setDragging(null)
      expect([...root].join()).not.toContain('lc-cursor')

      const prevented = () => {
        const event = new Event('selectstart', { cancelable: true })
        document.dispatchEvent(event)
        return event.defaultPrevented
      }
      expect(prevented()).toBe(false)
      canvas.setNativeSelection(false)
      expect(prevented()).toBe(true)
      canvas.setNativeSelection(true)
      expect(prevented()).toBe(false)
    })

    it('reports nothing after it is disposed', async () => {
      const { host, canvas } = await show(page(text('a', 'x')))
      await shows('.a', 'x')
      canvas.dispose()
      renderer = undefined
      host.setInstances.mockClear()
      host.state.currentDocument = null
      host.state.locale = 'en-US'
      await new Promise((resolve) => setTimeout(resolve, 10))
      expect(host.setInstances).not.toHaveBeenCalled()
    })
  })
}
