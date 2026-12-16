// @vitest-environment jsdom
import type { Plugin } from '@cdlab996/lowcode-types'
import { expect, it, vi } from 'vitest'

vi.mock('@cdlab996/lowcode-engine', () => ({
  createIntl: () => ({ intl: (key: string) => key }),
  definePlugin: (plugin: object) => plugin,
}))

const notifyInjected = vi.hoisted(() => vi.fn())
vi.mock('../src/notify', () => ({ notifyInjected }))

const plugin = (name: string, options?: unknown) =>
  ({ name, dependencies: [], setup() {}, options }) as unknown as Plugin

/** The module as the page `search` loads it, with what its scripts register. */
async function load(search: string, resources: object[] = []) {
  vi.resetModules()
  window.history.replaceState({}, '', search || '/')
  Object.assign(window, { injectConfig: undefined })
  if (search) Object.assign(window, { injectConfig: { type: 'custom' } })
  const { injectPlugins } = await import('../src')
  ;(window as any).__components.push(...resources)
  return injectPlugins
}

it('leaves the list alone without injection', async () => {
  const injectPlugins = await load('')
  const plugins = [plugin('a')]
  expect(await injectPlugins(plugins)).toBe(plugins)
})

it('replaces plugins by name, and adds the others and the setters', async () => {
  const own = { ...plugin('b'), setup: vi.fn() }
  const component = () => null
  component.displayName = 'ProbeSetter'
  const injectPlugins = await load('/?x', [
    { name: 'b', type: 'designerPlugin', module: { default: own } },
    { name: 'new', type: 'designerPlugin', module: plugin('new') },
    { name: 'probe', type: 'setter', module: component },
  ])
  const result = await injectPlugins([plugin('a'), plugin('b', { size: 1 })])
  expect(result.map(({ name }) => name)).toEqual([
    'a',
    'b',
    'new',
    'injectedSetters',
  ])
  expect(result[1].setup).toBe(own.setup)
  expect(result[1].options).toEqual({ size: 1 })

  const registerSetter = vi.fn()
  result[3].setup({ setters: { registerSetter } } as never, undefined)
  expect(registerSetter.mock.calls).toEqual([['ProbeSetter', component]])
  expect(notifyInjected).toHaveBeenCalledWith('injectedPlugins', [
    ['designerPlugin', 'b'],
    ['designerPlugin', 'new'],
    ['setter', 'probe'],
  ])
})
