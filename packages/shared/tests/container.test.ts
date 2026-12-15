import { describe, expect, expectTypeOf, it, vi } from 'vitest'
import { Container, createToken } from '../src'

const Config = createToken<{ theme: string }>('config')
const Events = createToken<{ dispose(): void }>('events')
const Hotkeys = createToken<{ dispose(): void }>('hotkeys')

describe('Container', () => {
  it('creates a service on its first use, once', () => {
    const factory = vi.fn(() => ({ theme: 'dark' }))
    const container = new Container()
    container.provide(Config, factory)
    expect(factory).not.toHaveBeenCalled()
    const config = container.get(Config)
    expectTypeOf(config).toEqualTypeOf<{ theme: string }>()
    expect(config.theme).toBe('dark')
    expect(container.get(Config)).toBe(config)
    expect(factory).toHaveBeenCalledTimes(1)
  })

  it('keeps the services of two containers apart', () => {
    const create = () => {
      const container = new Container()
      container.provide(Config, () => ({ theme: 'dark' }))
      return container.get(Config)
    }
    expect(create()).not.toBe(create())
  })

  it('tells tokens of the same name apart', () => {
    const other = createToken<number>('config')
    const container = new Container()
    container.provide(Config, () => ({ theme: 'dark' }))
    container.provide(other, () => 1)
    expect(container.get(other)).toBe(1)
  })

  it('reports a missing, a repeated and a circular service', () => {
    const container = new Container()
    expect(() => container.get(Config)).toThrow('"config" is not provided')
    container.provide(Events, (c) => c.get(Hotkeys))
    container.provide(Hotkeys, (c) => c.get(Events))
    expect(() => container.provide(Events, vi.fn())).toThrow(
      '"events" is already provided',
    )
    expect(() => container.get(Events)).toThrow('events → hotkeys → events')
  })

  it('tries again after a factory that threw', () => {
    const factory = vi
      .fn(() => ({ theme: 'dark' }))
      .mockImplementationOnce(() => {
        throw new Error('not yet')
      })
    const container = new Container()
    container.provide(Config, factory)
    expect(() => container.get(Config)).toThrow('not yet')
    expect(container.get(Config).theme).toBe('dark')
  })

  it('disposes a service before the ones it uses', () => {
    const order: string[] = []
    const container = new Container()
    container.provide(Hotkeys, (c) => {
      const events = c.get(Events)
      return {
        dispose() {
          expect(c.get(Events)).toBe(events)
          order.push('hotkeys')
        },
      }
    })
    container.provide(Events, () => ({ dispose: () => order.push('events') }))
    container.get(Hotkeys)
    container.dispose()
    container.dispose()
    expect(order).toEqual(['hotkeys', 'events'])
  })

  it('creates nothing to dispose it, nor after the dispose', () => {
    const factory = vi.fn(() => ({ dispose: vi.fn() }))
    const container = new Container()
    container.provide(Events, factory)
    container.dispose()
    expect(() => container.get(Events)).toThrow('"events" is disposed')
    expect(factory).not.toHaveBeenCalled()
  })
})
