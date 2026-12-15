import type { IPublicModelPluginContext } from '@cdlab996/lowcode-types'
import { definePlugin, PluginManager } from '../../src/plugin'

/** A promise, and what settles it. */
function deferred() {
  let resolve = () => {}
  const promise = new Promise<void>((fn) => {
    resolve = fn
  })
  return { promise, resolve }
}

describe('PluginManager', () => {
  let manager: PluginManager
  let calls: string[]

  beforeEach(() => {
    calls = []
    manager = new PluginManager(
      (name, disposables) =>
        ({
          name,
          onDispose: (release: () => void) => void disposables.add(release),
        }) as unknown as IPublicModelPluginContext,
    )
  })
  afterEach(() => {
    manager.dispose()
  })

  /** A plugin that logs its setup and its release. */
  const logged = (name: string, dependencies?: string[]) =>
    definePlugin({
      name,
      dependencies,
      setup(ctx) {
        calls.push(name)
        ctx.onDispose(() => calls.push(`-${name}`))
      },
    })

  it('sets a plugin up at the start, with its context and options', async () => {
    const setup = vi.fn()
    const plugin = definePlugin({
      name: 'own',
      setup: (ctx, options: { size?: number } | undefined) =>
        setup(ctx, options),
    })
    const options = { size: 1, undeclared: null }
    await manager.register(plugin.with(options))
    expect(setup).not.toHaveBeenCalled()
    await manager.start()
    expect(setup).toHaveBeenCalledOnce()
    expect(setup.mock.calls[0][0]).toMatchObject({ name: 'own' })
    expect(setup.mock.calls[0][1]).toBe(options)
  })

  it('does not change a plugin that gets options', () => {
    const plugin = definePlugin({ name: 'own', setup(_, size: number) {} })
    const other = plugin.with(1)
    expect(plugin.options).toBeUndefined()
    expect(other.options).toBe(1)
    expect(other.with(undefined).name).toBe('own')
  })

  describe('order', () => {
    it('is that of the list, after the dependencies', async () => {
      await manager.register(logged('a', ['c']))
      await manager.register(logged('b'))
      await manager.register(logged('c', ['d']))
      await manager.register(logged('d'))
      await manager.start()
      expect(calls).toEqual(['d', 'c', 'a', 'b'])
    })

    it('waits for a setup before the next', async () => {
      const { promise, resolve } = deferred()
      await manager.register(
        definePlugin({
          name: 'slow',
          async setup() {
            await promise
            calls.push('slow')
          },
        }),
      )
      await manager.register(logged('next'))
      const started = manager.start()
      await Promise.resolve()
      expect(calls).toEqual([])
      resolve()
      await started
      expect(calls).toEqual(['slow', 'next'])
    })

    it('needs every dependency', async () => {
      await manager.register(logged('a', ['b']))
      await expect(manager.start()).rejects.toThrow(
        'The plugin "a" needs "b", which is missing',
      )
      expect(calls).toEqual([])
    })

    it('reports plugins that depend on each other', async () => {
      await manager.register(logged('a', ['b']))
      await manager.register(logged('b', ['a']))
      await expect(manager.start()).rejects.toThrow('a > b > a')
    })
  })

  describe('a running engine', () => {
    it('sets a plugin up at once', async () => {
      await manager.start()
      await manager.register(logged('a'))
      await manager.register(logged('b', ['a']))
      expect(calls).toEqual(['a', 'b'])
      await expect(manager.register(logged('c', ['x']))).rejects.toThrow('"x"')
      expect(manager.has('c')).toBe(false)
    })

    it('rejects a plugin that fails, without what it registered', async () => {
      await manager.start()
      const failing = definePlugin({
        name: 'failing',
        setup(ctx) {
          ctx.onDispose(() => calls.push('released'))
          throw new Error('no')
        },
      })
      await expect(manager.register(failing)).rejects.toThrow('no')
      expect(calls).toEqual(['released'])
      expect(manager.has('failing')).toBe(false)
      // Its name is free again
      await manager.register(logged('failing'))
      expect(calls).toEqual(['released', 'failing'])
    })

    it('takes a plugin that another one registers', async () => {
      await manager.register(
        definePlugin({ name: 'outer', setup: () => manager.register(inner) }),
      )
      const inner = logged('inner')
      await manager.register(logged('last'))
      await manager.start()
      expect(calls).toEqual(['inner', 'last'])
    })
  })

  it('goes on after a plugin that fails, without its dependents', async () => {
    await manager.register(logged('dependent', ['failing']))
    await manager.register(
      definePlugin({
        name: 'failing',
        async setup(ctx) {
          ctx.onDispose(() => calls.push('released'))
          throw new Error('no')
        },
      }),
    )
    await manager.register(logged('other'))
    await manager.start()
    expect(calls).toEqual(['released', 'other'])
    expect(manager.has('failing')).toBe(false)
    expect(manager.has('dependent')).toBe(false)
    expect(manager.has('other')).toBe(true)
  })

  it('takes every name once', async () => {
    await manager.register(logged('a'))
    await expect(manager.register(logged('a'))).rejects.toThrow('"a"')
    await manager.start()
    expect(calls).toEqual(['a'])
  })

  it('gives what a setup returned, once it is done', async () => {
    const { promise, resolve } = deferred()
    const plugin = definePlugin({
      name: 'own',
      async setup() {
        await promise
        return { open: () => 'opened' }
      },
    })
    expect(manager.get(plugin)).toBeUndefined()
    await manager.register(plugin)
    const started = manager.start()
    expect(manager.get(plugin)).toBeUndefined()
    resolve()
    await started
    expect(manager.get(plugin)?.open()).toBe('opened')
    manager.delete('own')
    expect(manager.get(plugin)).toBeUndefined()
  })

  describe('release', () => {
    it('takes a plugin out with what it registered, the last first', async () => {
      await manager.register(
        definePlugin({
          name: 'own',
          setup(ctx) {
            ctx.onDispose(() => calls.push('first'))
            ctx.onDispose(() => calls.push('second'))
          },
        }),
      )
      await manager.start()
      expect(manager.delete('own')).toBe(true)
      expect(manager.delete('own')).toBe(false)
      expect(calls).toEqual(['second', 'first'])
      expect(manager.has('own')).toBe(false)
    })

    it('does not set up a plugin deleted before the start', async () => {
      await manager.register(logged('a'))
      expect(manager.delete('a')).toBe(true)
      await manager.start()
      expect(calls).toEqual([])
    })

    it('releases dependents first, also after one that throws', async () => {
      await manager.register(logged('dependent', ['base']))
      await manager.register(logged('base'))
      await manager.register(
        definePlugin({
          name: 'broken',
          setup(ctx) {
            ctx.onDispose(() => {
              throw new Error('broken')
            })
          },
        }),
      )
      await manager.start()
      calls = []
      manager.dispose()
      expect(calls).toEqual(['-dependent', '-base'])
      expect(manager.has('base')).toBe(false)
    })

    it('a dispose during a setup releases what it registers later', async () => {
      const { promise, resolve } = deferred()
      const slow = definePlugin({
        name: 'slow',
        async setup(ctx) {
          ctx.onDispose(() => calls.push('early'))
          await promise
          ctx.onDispose(() => calls.push('late'))
          return {}
        },
      })
      await manager.register(slow)
      await manager.register(logged('next'))
      const started = manager.start()
      manager.dispose()
      expect(calls).toEqual(['early'])
      resolve()
      await started
      expect(calls).toEqual(['early', 'late'])
      expect(manager.get(slow)).toBeUndefined()
      // Nothing starts in a disposed engine
      await manager.register(logged('after'))
      expect(calls).toEqual(['early', 'late'])
    })
  })
})
