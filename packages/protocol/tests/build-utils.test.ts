// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'
import { buildUtils } from '../src'

const lib = {
  format: (v: unknown) => `f:${v}`,
  nested: { deep: { fn: () => 'deep' } },
}

describe('buildUtils', () => {
  afterEach(() => {
    Reflect.deleteProperty(window, 'UtilLib')
  })

  it('reads npm utils like the code generator imports them', () => {
    ;(window as never as Record<string, unknown>).UtilLib = lib
    const libraryMap = { 'util-lib': 'UtilLib' }
    const npm = (name: string, content: object) => ({
      name,
      type: 'npm' as const,
      content: { package: 'util-lib', ...content },
    })
    const utils = buildUtils(libraryMap, [
      // `import { format as __named } from 'util-lib'`
      npm('named', { exportName: 'format' }),
      // `import { named as __byName }`: the export of the util's name
      npm('format', {}),
      npm('whole', { exportName: 'ignored', destructuring: false }),
      npm('deep', { exportName: 'nested', subName: 'deep.fn' }),
      npm('missing', { package: 'not-loaded' }),
    ])
    expect((utils.named as typeof lib.format)(1)).toBe('f:1')
    expect(utils.format).toBe(lib.format)
    expect(utils.whole).toBe(lib)
    expect((utils.deep as () => string)()).toBe('deep')
    expect(utils).not.toHaveProperty('missing')
  })

  it('evaluates function utils', () => {
    const utils = buildUtils({}, [
      {
        name: 'double',
        type: 'function',
        content: { type: 'JSFunction', value: 'function (v) { return v * 2 }' },
      },
      {
        name: 'arrow',
        type: 'function',
        content: { type: 'JSExpression', value: '(v) => v + 1' },
      },
    ])
    expect((utils.double as (v: number) => number)(2)).toBe(4)
    expect((utils.arrow as (v: number) => number)(2)).toBe(3)
  })

  it('takes nothing for no utils', () => {
    expect(buildUtils({}, undefined)).toEqual({})
    expect(buildUtils({}, {} as never)).toEqual({})
  })
})
