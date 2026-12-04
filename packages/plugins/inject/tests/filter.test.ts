import { describe, expect, it } from 'vitest'
import {
  matchesInjectedResource,
  matchesInjectUrl,
  resourcePrefix,
} from '../src/filter'

// The upstream scope, built so the source keeps no trace of it
const upstream = (name: string) => ['@ali', name].join('/')

describe('resourcePrefix', () => {
  it('builds the package-scope prefix of a resource type', () => {
    expect(resourcePrefix('plugin')).toBe('@cdlab996/lowcode-plugin-')
    expect(resourcePrefix('vs')).toBe('@cdlab996/lowcode-vs-')
  })
})

describe('matchesInjectUrl', () => {
  it('matches a URL whose name query has the type prefix', () => {
    expect(
      matchesInjectUrl(
        'http://127.0.0.1:8899/a.js?name=@cdlab996/lowcode-plugin-foo',
        'plugin',
      ),
    ).toBe(true)
  })

  it('rejects a URL of another type', () => {
    expect(
      matchesInjectUrl(
        'http://x/a.js?name=@cdlab996/lowcode-vs-color',
        'plugin',
      ),
    ).toBe(false)
  })

  it('rejects a URL of another scope', () => {
    expect(
      matchesInjectUrl('http://x/a.js?name=@other/plugin-foo', 'plugin'),
    ).toBe(false)
  })

  it('rejects the old upstream scope', () => {
    expect(
      matchesInjectUrl(
        `http://x/a.js?name=${upstream('plugin-foo')}`,
        'plugin',
      ),
    ).toBe(false)
  })

  it('matches an object item by its type through the type map', () => {
    expect(matchesInjectUrl({ type: 'setter', url: 'u' }, 'vs')).toBe(true)
    expect(matchesInjectUrl({ type: 'meta', url: 'u' }, 'component')).toBe(true)
    expect(matchesInjectUrl({ type: 'setter', url: 'u' }, 'plugin')).toBe(false)
  })

  it('rejects an object item without a type', () => {
    expect(matchesInjectUrl({ url: 'u' }, 'plugin')).toBe(false)
  })

  it('lets everything pass without a type', () => {
    expect(
      matchesInjectUrl(`http://x/a.js?name=${upstream('plugin-foo')}`, ''),
    ).toBe(true)
    expect(matchesInjectUrl({ url: 'u' }, undefined)).toBe(true)
  })
})

describe('matchesInjectedResource', () => {
  it('matches a resource with a type through the type map', () => {
    expect(
      matchesInjectedResource(
        { name: 'any', type: 'designerPlugin' },
        'plugin',
      ),
    ).toBe(true)
    expect(
      matchesInjectedResource({ name: 'any', type: 'setter' }, 'plugin'),
    ).toBe(false)
  })

  it('ignores the name when the type is set', () => {
    expect(
      matchesInjectedResource(
        { name: '@cdlab996/lowcode-plugin-foo', type: 'setter' },
        'plugin',
      ),
    ).toBe(false)
  })

  it('matches a resource without a type by its name prefix', () => {
    expect(
      matchesInjectedResource({ name: '@cdlab996/lowcode-vs-color' }, 'vs'),
    ).toBe(true)
    expect(
      matchesInjectedResource({ name: '@cdlab996/lowcode-plugin-foo' }, 'vs'),
    ).toBe(false)
    expect(matchesInjectedResource({ name: upstream('vs-color') }, 'vs')).toBe(
      false,
    )
    expect(
      matchesInjectedResource({ name: 'x-@cdlab996/lowcode-vs-color' }, 'vs'),
    ).toBe(false)
  })

  it('keeps a resource without type and name', () => {
    expect(matchesInjectedResource({}, 'vs')).toBe(true)
  })

  it('lets everything pass without a type', () => {
    expect(
      matchesInjectedResource({ name: upstream('vs-color') }, undefined),
    ).toBe(true)
  })
})
