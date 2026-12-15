import type {
  IPublicApiPlugins,
  IPublicModelPluginContext,
} from '@cdlab996/lowcode-types'
import { EngineConfig } from '../../src'
import { LowCodePluginManager } from '../../src/plugin/plugin-manager'
import type { ILowCodePluginContextPrivate } from '../../src/plugin/plugin-types'

let config: EngineConfig
let contextApiAssembler: any

describe('LowCodePluginManager', () => {
  let pluginManager: IPublicApiPlugins
  beforeEach(() => {
    config = new EngineConfig()
    contextApiAssembler = {
      assembleApis(context: ILowCodePluginContextPrivate) {
        context.plugins = pluginManager as IPublicApiPlugins
        // mock set apis
      },
    }
    pluginManager = new LowCodePluginManager(
      config,
      contextApiAssembler,
    ).toProxy()
  })
  afterEach(() => {
    pluginManager.dispose()
  })

  it('register calls the plugin factory with the right ctx', () => {
    const mockFn = vi.fn()
    const creator2 = (ctx: IPublicModelPluginContext) => {
      mockFn(ctx)
      return {
        init: vi.fn(),
      }
    }
    creator2.pluginName = 'demo1'
    pluginManager.register(creator2)

    const [expectedCtx] = mockFn.mock.calls[0]
    expect(expectedCtx).toHaveProperty('project')
    expect(expectedCtx).toHaveProperty('setters')
    expect(expectedCtx).toHaveProperty('material')
    expect(expectedCtx).toHaveProperty('hotkey')
    expect(expectedCtx).toHaveProperty('plugins')
    expect(expectedCtx).toHaveProperty('skeleton')
    expect(expectedCtx).toHaveProperty('logger')
    expect(expectedCtx).toHaveProperty('config')
    expect(expectedCtx).toHaveProperty('event')
    expect(expectedCtx).toHaveProperty('preference')
  })

  it('register, then init the plugin', async () => {
    const mockFn = vi.fn()
    const creator2 = (ctx: IPublicModelPluginContext) => {
      return {
        init: mockFn,
        exports() {
          return {
            x: 1,
            y: 2,
          }
        },
      }
    }
    creator2.pluginName = 'demo1'
    pluginManager.register(creator2)
    await pluginManager.init()
    expect(pluginManager.size).toBe(1)
    expect(pluginManager.has('demo1')).toBeTruthy()
    expect(pluginManager.get('demo1')!.isInited()).toBeTruthy()
    expect(pluginManager.demo1).toBeTruthy()
    expect(pluginManager.demo1.x).toBe(1)
    expect(pluginManager.demo1.y).toBe(2)
    expect(pluginManager.demo1.z).toBeUndefined()
    expect(mockFn).toHaveBeenCalled()
  })

  it('register, then setDisabled', async () => {
    const mockFn = vi.fn()
    const creator2 = (ctx: IPublicModelPluginContext) => {
      return {
        init: mockFn,
      }
    }
    creator2.pluginName = 'demo1'

    pluginManager.register(creator2)
    await pluginManager.init()
    expect(pluginManager.demo1).toBeTruthy()
    pluginManager.setDisabled('demo1', true)
    expect(pluginManager.demo1).toBeUndefined()
  })

  it('register, then plugin.setDisabled', async () => {
    const mockFn = vi.fn()
    const creator2 = (ctx: IPublicModelPluginContext) => {
      return {
        init: mockFn,
      }
    }
    creator2.pluginName = 'demo1'

    pluginManager.register(creator2)
    await pluginManager.init()
    expect(pluginManager.demo1).toBeTruthy()
    pluginManager.get('demo1').setDisabled()
    expect(pluginManager.demo1).toBeUndefined()
  })

  it('delete calls the plugin destroy', async () => {
    const mockFn = vi.fn()
    const creator2 = (ctx: IPublicModelPluginContext) => {
      return {
        init: vi.fn(),
        destroy: mockFn,
      }
    }
    creator2.pluginName = 'demo1'
    pluginManager.register(creator2)

    await pluginManager.init()
    await pluginManager.delete('demo1')
    expect(mockFn).toHaveBeenCalled()
    await pluginManager.delete('non-existing')
  })

  describe('dependencies', () => {
    it('dependencies', async () => {
      const mockFn = vi.fn()
      const creator21 = (ctx: IPublicModelPluginContext) => {
        return {
          init: () => mockFn('demo1'),
        }
      }
      creator21.pluginName = 'demo1'
      creator21.meta = {
        dependencies: ['demo2'],
      }
      pluginManager.register(creator21)
      const creator22 = (ctx: IPublicModelPluginContext) => {
        return {
          init: () => mockFn('demo2'),
        }
      }
      creator22.pluginName = 'demo2'
      pluginManager.register(creator22)

      await pluginManager.init()
      expect(mockFn).toHaveBeenNthCalledWith(1, 'demo2')
      expect(mockFn).toHaveBeenNthCalledWith(2, 'demo1')
    })

    it('dependencies as a string', async () => {
      const mockFn = vi.fn()
      const creator21 = (ctx: IPublicModelPluginContext) => {
        return {
          init: () => mockFn('demo1'),
        }
      }
      creator21.pluginName = 'demo1'
      creator21.meta = {
        dependencies: 'demo2',
      }
      pluginManager.register(creator21)
      const creator22 = (ctx: IPublicModelPluginContext) => {
        return {
          init: () => mockFn('demo2'),
        }
      }
      creator22.pluginName = 'demo2'
      pluginManager.register(creator22)

      await pluginManager.init()
      expect(mockFn).toHaveBeenNthCalledWith(1, 'demo2')
      expect(mockFn).toHaveBeenNthCalledWith(2, 'demo1')
    })
  })

  it('engine version dependency', async () => {
    const mockFn = vi.fn()
    const creator21 = (ctx: IPublicModelPluginContext) => {
      return {
        init: () => mockFn('demo1'),
      }
    }
    creator21.pluginName = 'demo1'
    creator21.meta = {
      engines: {
        lowcodeEngine: '^1.1.0',
      },
    }
    config.set('ENGINE_VERSION', '1.0.1')

    console.log('version: ', config.get('ENGINE_VERSION'))
    // not match should skip
    pluginManager.register(creator21).catch((e) => {
      expect(e).toEqual(
        new Error(
          'plugin demo1 skipped, engine check failed, current engine version is 1.0.1, meta.engines.lowcodeEngine is ^1.1.0',
        ),
      )
    })

    expect(pluginManager.plugins.length).toBe(0)

    const creator22 = (ctx: IPublicModelPluginContext) => {
      return {
        init: () => mockFn('demo2'),
      }
    }
    creator22.pluginName = 'demo2'
    creator22.meta = {
      engines: {
        lowcodeEngine: '^1.0.1',
      },
    }

    config.set('ENGINE_VERSION', '1.0.3')
    pluginManager.register(creator22)
    expect(pluginManager.plugins.length).toBe(1)

    const creator23 = (ctx: IPublicModelPluginContext) => {
      return {
        init: () => mockFn('demo3'),
      }
    }
    creator23.pluginName = 'demo3'
    creator23.meta = {
      engines: {
        lowcodeEngine: '1.x',
      },
    }
    config.set('ENGINE_VERSION', '1.1.1')
    pluginManager.register(creator23)
    expect(pluginManager.plugins.length).toBe(2)
  })

  it('autoInit', async () => {
    const mockFn = vi.fn()
    const creator2 = (ctx: IPublicModelPluginContext) => {
      return {
        init: mockFn,
      }
    }
    creator2.pluginName = 'demo1'
    await pluginManager.register(creator2, { autoInit: true })
    expect(mockFn).toHaveBeenCalled()
  })

  it('a plugin inits once unless forced', async () => {
    const mockFn = vi.fn()
    const creator2 = (ctx: IPublicModelPluginContext) => {
      return {
        name: 'demo1',
        init: mockFn,
      }
    }
    creator2.pluginName = 'demo1'
    pluginManager.register(creator2)
    await pluginManager.init()
    expect(mockFn).toHaveBeenCalledTimes(1)

    pluginManager.get('demo1')!.init()
    expect(mockFn).toHaveBeenCalledTimes(1)

    pluginManager.get('demo1')!.init(true)
    expect(mockFn).toHaveBeenCalledTimes(2)
  })

  it('rejects a duplicate registration by default', async () => {
    const mockFn = vi.fn()
    const mockPlugin = (ctx: IPublicModelPluginContext) => {
      return {
        init: mockFn,
      }
    }
    mockPlugin.pluginName = 'demoDuplicated'
    pluginManager.register(mockPlugin)
    pluginManager.register(mockPlugin).catch((e) => {
      expect(e).toEqual(new Error('Plugin with name demoDuplicated exists'))
    })
    await pluginManager.init()
  })

  it('override allows a duplicate registration', async () => {
    const mockFn = vi.fn()
    const mockPlugin = (ctx: IPublicModelPluginContext) => {
      return {
        init: mockFn,
      }
    }
    mockPlugin.pluginName = 'demoOverride'
    pluginManager.register(mockPlugin)
    pluginManager.register(mockPlugin, { override: true })
    await pluginManager.init()
  })

  it('override destroys the replaced plugin if it was initialized', async () => {
    const mockInitFn = vi.fn()
    const mockDestroyFn = vi.fn()
    const mockPlugin = (ctx: IPublicModelPluginContext) => {
      return {
        init: mockInitFn,
        destroy: mockDestroyFn,
      }
    }
    mockPlugin.pluginName = 'demoOverride'
    await pluginManager.register(mockPlugin, { autoInit: true })
    expect(mockInitFn).toHaveBeenCalledTimes(1)
    await pluginManager.register(mockPlugin, { override: true })
    expect(mockDestroyFn).toHaveBeenCalledTimes(1)
    await pluginManager.init()
  })

  it('override leaves only the new plugin, deleted and destroyed', async () => {
    const calls: string[] = []
    const create = (id: string) =>
      Object.assign(
        () => ({
          init: () => void calls.push(`init ${id}`),
          destroy: () => void calls.push(`destroy ${id}`),
        }),
        { pluginName: 'demoOverride' },
      )
    await pluginManager.register(create('1'), { autoInit: true })
    await pluginManager.register(create('2'), {
      autoInit: true,
      override: true,
    })
    expect(pluginManager.getAll()).toHaveLength(1)
    await pluginManager.delete('demoOverride')
    expect(calls).toEqual(['init 1', 'destroy 1', 'init 2', 'destroy 2'])
    expect(pluginManager.getAll()).toHaveLength(0)
    expect(pluginManager.has('demoOverride')).toBe(false)
  })

  it('a rejected registration runs no factory and keeps the plugin', async () => {
    const destroy = vi.fn()
    const first = Object.assign(() => ({ init() {}, destroy }), {
      pluginName: 'demoRejected',
    })
    await pluginManager.register(first, { autoInit: true })
    const factory = vi.fn(() => ({}))
    const create = (meta = {}) =>
      Object.assign((ctx: any) => factory(), {
        pluginName: 'demoRejected',
        meta,
      })
    await expect(pluginManager.register(create())).rejects.toThrow('exists')
    config.set('ENGINE_VERSION', '3.0.0')
    await expect(
      pluginManager.register(
        create({ engines: { lowcodeEngine: '^99.0.0' } }),
        {
          override: true,
        },
      ),
    ).rejects.toThrow('engine check failed')
    expect(factory).not.toHaveBeenCalled()
    expect(destroy).not.toHaveBeenCalled()
    expect(pluginManager.get('demoRejected')?.isInited()).toBe(true)
  })

  it('dispose', async () => {
    const creator2 = (ctx: IPublicModelPluginContext) => {
      return {}
    }
    creator2.pluginName = 'demo1'
    pluginManager.register(creator2)
    await pluginManager.init()
    const plugin = pluginManager.get('demo1')!
    await plugin.dispose()

    expect(pluginManager.has('demo1')).toBeFalsy()
  })

  describe('release', () => {
    const create = (name: string, config: object, meta = {}) =>
      Object.assign(() => config, { pluginName: name, meta })

    it('releases what a plugin added to its context with it', async () => {
      const calls: string[] = []
      const plugin = Object.assign(
        (ctx: IPublicModelPluginContext) => {
          ctx.onDispose(() => calls.push('created'))
          return {
            init: () => ctx.onDispose(() => calls.push('inited')),
            destroy: () => void calls.push('destroy'),
          }
        },
        { pluginName: 'release' },
      )
      await pluginManager.register(plugin, {}, { autoInit: true })
      await pluginManager.delete('release')
      expect(calls).toEqual(['destroy', 'inited', 'created'])
    })

    it('an override releases the old plugin only', async () => {
      const released = vi.fn()
      const plugin = (id: number) =>
        Object.assign(
          (ctx: IPublicModelPluginContext) => {
            ctx.onDispose(() => released(id))
            return {}
          },
          { pluginName: 'release' },
        )
      await pluginManager.register(plugin(1), {}, { autoInit: true })
      await pluginManager.register(plugin(2), {}, { override: true })
      expect(released.mock.calls).toEqual([[1]])
    })

    it('destroys dependents first, also after one that throws', async () => {
      const calls: string[] = []
      const error = vi.spyOn(console, 'error').mockImplementation(() => {})
      const log = (id: string) => ({ destroy: () => void calls.push(id) })
      await pluginManager.register(
        create('dependent', log('dependent'), { dependencies: ['base'] }),
      )
      await pluginManager.register(create('base', log('base')))
      await pluginManager.register(
        create('broken', {
          destroy() {
            throw new Error('broken')
          },
        }),
      )
      await pluginManager.init()
      await pluginManager.dispose()
      expect(calls).toEqual(['dependent', 'base'])
      expect(pluginManager.size).toBe(0)
      error.mockRestore()
    })

    it('a dispose during init destroys what starts after it', async () => {
      const calls: string[] = []
      let finish = () => {}
      const plugin = Object.assign(
        (ctx: IPublicModelPluginContext) => ({
          async init() {
            await new Promise<void>((resolve) => {
              finish = resolve
            })
            ctx.onDispose(() => calls.push('released'))
          },
          destroy: () => void calls.push('destroy'),
        }),
        { pluginName: 'slow' },
      )
      const init = vi.fn()
      await pluginManager.register(plugin)
      await pluginManager.register(create('next', { init }))
      const started = pluginManager.init()
      await pluginManager.dispose()
      finish()
      await started
      expect(calls).toEqual(['released', 'destroy'])
      expect(init).not.toHaveBeenCalled()
    })
  })

  it('getAll', async () => {
    const creator2 = (ctx: IPublicModelPluginContext) => {
      return {}
    }
    creator2.pluginName = 'demo1'
    pluginManager.register(creator2)
    await pluginManager.init()

    expect(pluginManager.getAll()).toHaveLength(1)
  })

  it('getPluginPreference without a preference', async () => {
    const creator2 = (ctx: IPublicModelPluginContext) => {
      return {}
    }
    creator2.pluginName = 'demo1'
    pluginManager.register(creator2)
    await pluginManager.init()

    expect(pluginManager.getPluginPreference()).toBeNull()
  })

  it('getPluginPreference', async () => {
    const creator2 = (ctx: IPublicModelPluginContext) => {
      return {}
    }
    const preference = new Map()
    preference.set('demo1', { a: 1, b: 2 })
    creator2.pluginName = 'demo1'
    pluginManager.register(creator2)
    await pluginManager.init(preference)

    expect(pluginManager.getPluginPreference('demo1')).toEqual({ a: 1, b: 2 })
  })

  it('init passes the preference to the plugin', async () => {
    const mockFn = vi.fn()
    const mockFnForCtx = vi.fn()
    const mockFnForCtx2 = vi.fn()
    const mockPreference = new Map()
    mockPreference.set('demo1', {
      key1: 'value for key1',
      key2: false,
      key3: 123,
      key5: 'value for key5, but declared, should not work',
    })

    const creator2 = (ctx: IPublicModelPluginContext) => {
      mockFnForCtx(ctx)
      return {
        init: vi.fn(),
      }
    }
    creator2.pluginName = 'demo1'
    creator2.meta = {
      preferenceDeclaration: {
        title: 'demo1的的参数定义',
        properties: [
          {
            key: 'key1',
            type: 'string',
            description: 'this is description for key1',
          },
          {
            key: 'key2',
            type: 'boolean',
            description: 'this is description for key2',
          },
          {
            key: 'key3',
            type: 'number',
            description: 'this is description for key3',
          },
          {
            key: 'key4',
            type: 'string',
            description: 'this is description for key4',
          },
        ],
      },
    }
    const creator22 = (ctx: IPublicModelPluginContext) => {
      mockFnForCtx2(ctx)
      return {
        init: vi.fn(),
      }
    }
    creator22.pluginName = 'demo2'
    creator22.meta = {
      preferenceDeclaration: {
        title: 'demo1的的参数定义',
        properties: [
          {
            key: 'key1',
            type: 'string',
            description: 'this is description for key1',
          },
        ],
      },
    }
    pluginManager.register(creator2)
    pluginManager.register(creator22)
    expect(mockFnForCtx).toHaveBeenCalledTimes(1)

    await pluginManager.init(mockPreference)
    // creator2 only get excuted once
    expect(mockFnForCtx).toHaveBeenCalledTimes(1)

    const [expectedCtx, expectedOptions] = mockFnForCtx.mock.calls[0]
    expect(expectedCtx).toHaveProperty('preference')

    // test normal case
    expect(expectedCtx.preference.getPreferenceValue('key1', 'default')).toBe(
      'value for key1',
    )

    // test default value logic
    expect(
      expectedCtx.preference.getPreferenceValue('key4', 'default for key4'),
    ).toBe('default for key4')

    // test undeclared key
    expect(
      expectedCtx.preference.getPreferenceValue('key5', 'default for key5'),
    ).toBeUndefined()

    // no preference defined
    const [expectedCtx2] = mockFnForCtx2.mock.calls[0]
    expect(expectedCtx2.preference.getPreferenceValue('key1')).toBeUndefined()
  })

  it('rejects a plugin without pluginName', async () => {
    const creator2 = (ctx: IPublicModelPluginContext) => {
      return {
        name: 'xxx',
        init: () => {},
      }
    }
    await expect(pluginManager.register(creator2)).rejects.toThrow(
      'pluginName required',
    )
    expect(pluginManager.get('xxx')).toBeUndefined()
  })

  it('custom plugin context', async () => {
    const mockFn = vi.fn()
    const mockFn2 = vi.fn()

    const creator2 = (ctx: IPublicModelPluginContext) => {
      mockFn2(ctx)
      return {
        init: () => mockFn('anonymous'),
      }
    }
    creator2.pluginName = 'yyy'
    config.set('enhancePluginContextHook', (originalContext) => {
      originalContext.newProp = 1
    })
    await pluginManager.register(creator2)
    const [expectedCtx] = mockFn2.mock.calls[0]
    expect(expectedCtx).toHaveProperty('newProp')
  })
})
