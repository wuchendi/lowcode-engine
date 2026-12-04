// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'

const init = vi.fn()

vi.mock('@monaco-editor/loader', () => ({
  default: { config: vi.fn(), init: () => init() },
}))

/** A fresh copy of the module, like the one bundled in another script. */
async function copy() {
  vi.resetModules()
  return import('../src/monaco')
}

afterEach(() => {
  init.mockReset()
  Reflect.deleteProperty(window, 'monaco')
  Reflect.deleteProperty(window, '__lowcodeMonacoLoading')
  for (const link of document.querySelectorAll('link')) link.remove()
})

/** What editor.main.js does: appends its stylesheet, then resolves. */
function initAppendingStyles(sheet: unknown = null) {
  init.mockImplementation(() => {
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = '/runtime/monaco/vs/editor/editor.main.css'
    Object.defineProperty(link, 'sheet', { value: sheet })
    document.head.appendChild(link)
    return Promise.resolve({ editor: {} })
  })
}

/** Whether a promise has settled after pending tasks ran. */
async function settled(promise: Promise<unknown>) {
  let done = false
  promise.then(
    () => (done = true),
    () => (done = true),
  )
  await new Promise((r) => setTimeout(r, 10))
  return done
}

describe('getMonaco', () => {
  it('loads Monaco once for every copy of the package', async () => {
    let resolve!: (monaco: unknown) => void
    init.mockReturnValue(new Promise((r) => (resolve = r)))
    const a = (await copy()).getCommonMonaco(undefined)
    const b = (await copy()).getCommonMonaco(undefined)
    resolve({ editor: {} })
    expect(await a).toEqual({ editor: {} })
    expect(await b).toEqual({ editor: {} })
    expect(init).toHaveBeenCalledTimes(1)
  })

  it('uses a Monaco already on the page', async () => {
    ;(window as unknown as Record<string, unknown>).monaco = { page: true }
    expect(await (await copy()).getCommonMonaco(undefined)).toEqual({
      page: true,
    })
    expect(init).not.toHaveBeenCalled()
  })

  it('tries again after a failed load', async () => {
    init.mockRejectedValueOnce(new Error('offline'))
    const { getCommonMonaco } = await copy()
    await expect(getCommonMonaco(undefined)).rejects.toThrow('offline')
    init.mockResolvedValueOnce({ ok: true })
    expect(await getCommonMonaco(undefined)).toEqual({ ok: true })
  })

  it('waits for editor.main.css before resolving', async () => {
    initAppendingStyles()
    const monaco = (await copy()).getCommonMonaco(undefined)
    expect(await settled(monaco)).toBe(false)
    document
      .querySelector('link[href*="editor.main.css"]')
      ?.dispatchEvent(new Event('load'))
    expect(await monaco).toEqual({ editor: {} })
  })

  it('does not hang when editor.main.css fails to load', async () => {
    initAppendingStyles()
    const monaco = (await copy()).getCommonMonaco(undefined)
    expect(await settled(monaco)).toBe(false)
    document
      .querySelector('link[href*="editor.main.css"]')
      ?.dispatchEvent(new Event('error'))
    expect(await monaco).toEqual({ editor: {} })
  })

  it('does not wait for an editor.main.css already loaded', async () => {
    initAppendingStyles({})
    expect(await (await copy()).getCommonMonaco(undefined)).toEqual({
      editor: {},
    })
  })

  it('makes a copy of the package wait for the styles too', async () => {
    initAppendingStyles()
    const a = (await copy()).getCommonMonaco(undefined)
    await settled(a)
    // editor.main.js has set window.monaco, the styles are still loading
    ;(window as unknown as Record<string, unknown>).monaco = { editor: {} }
    const b = (await copy()).getCommonMonaco(undefined)
    expect(await settled(b)).toBe(false)
    document
      .querySelector('link[href*="editor.main.css"]')
      ?.dispatchEvent(new Event('load'))
    expect(await b).toEqual({ editor: {} })
  })
})
