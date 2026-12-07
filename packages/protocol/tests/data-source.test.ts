import { describe, expect, it } from 'vitest'
import { RuntimeDataSourceStatus } from '../src'

describe('data source types', () => {
  it('exports the runtime data source status values', () => {
    expect(Object.values(RuntimeDataSourceStatus)).toEqual([
      'init',
      'loading',
      'loaded',
      'error',
    ])
  })
})
