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
})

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
})
