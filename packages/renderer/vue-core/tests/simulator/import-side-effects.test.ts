import { afterEach, describe, expect, it, vi } from 'vitest'
import { getAdapter, getRouterAdapter } from '../../src/adapter'
import { createStubHost } from './stub-host'

// `vi.resetModules()` reloads the adapter module too: re-install the adapter
const adapter = getAdapter()
const routerAdapter = getRouterAdapter()
async function importSimulator() {
  const module = await import('../../src/simulator')
  const fresh = await import('../../src/adapter')
  fresh.setAdapter(adapter)
  fresh.setRouterAdapter(routerAdapter)
  return module
}

const win = window as any

function listenedEvents(spy: { mock: { calls: unknown[][] } }) {
  return spy.mock.calls.map(([type]) => type)
}

describe('simulator: no import-time side effects', () => {
  afterEach(() => {
    vi.restoreAllMocks()
    win.lowcodeCanvas = undefined
  })

  it('importing the simulator creates nothing and registers no listeners', async () => {
    const winSpy = vi.spyOn(window, 'addEventListener')
    const docSpy = vi.spyOn(document, 'addEventListener')
    vi.resetModules()

    await expect(import('../../src/simulator')).resolves.toBeDefined()

    expect(winSpy).not.toHaveBeenCalled()
    expect(listenedEvents(docSpy)).not.toContain('selectstart')
    expect(listenedEvents(docSpy)).not.toContain('dragstart')
  })

  it('createSimulatorRenderer uses the given host only', async () => {
    const { createSimulatorRenderer } = await importSimulator()
    const simulator = createSimulatorRenderer(createStubHost())
    expect(win.lowcodeCanvas).toBeUndefined()
    simulator.dispose()
  })

  it('connectSimulator connects to the designer of the frame', async () => {
    const { connectSimulator } = await importSimulator()
    expect(connectSimulator).toThrow('canvas of a designer')
    const host = createStubHost()
    win.lowcodeCanvas = host
    connectSimulator()
    expect(host.connect).toHaveBeenCalledTimes(1)
  })
})
