// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'

const imported = vi.fn()

vi.mock('monaco-editor', () => {
  imported()
  return { editor: { bundled: true } }
})

/** A fresh copy of the module, like the one bundled in another script. */
async function copy() {
  vi.resetModules()
  return import('../src/monaco')
}

afterEach(() => {
  imported.mockReset()
  Reflect.deleteProperty(window, '__lowcodeMonacoLoader')
  Reflect.deleteProperty(window, '__lowcodeMonacoLoading')
})

describe('getMonaco', () => {
  it('imports monaco-editor when the page registers no loader', async () => {
    const monaco = await (await copy()).getMonaco()
    expect(monaco.editor).toEqual({ bundled: true })
    expect(imported).toHaveBeenCalledTimes(1)
  })

  it('uses the loader the page registers, for every copy of the package', async () => {
    let resolve!: (monaco: unknown) => void
    const load = vi.fn(() => new Promise((r) => (resolve = r)))
    ;(await copy()).setMonacoLoader(load as never)
    const a = (await copy()).getMonaco()
    const b = (await copy()).getMonaco()
    resolve({ page: true })
    expect(await a).toEqual({ page: true })
    expect(await b).toEqual({ page: true })
    expect(load).toHaveBeenCalledTimes(1)
    expect(imported).not.toHaveBeenCalled()
  })

  it('tries again after a failed load', async () => {
    const load = vi
      .fn()
      .mockRejectedValueOnce(new Error('offline'))
      .mockResolvedValueOnce({ ok: true })
    const { getMonaco, setMonacoLoader } = await copy()
    setMonacoLoader(load)
    await expect(getMonaco()).rejects.toThrow('offline')
    expect(await getMonaco()).toEqual({ ok: true })
  })
})
