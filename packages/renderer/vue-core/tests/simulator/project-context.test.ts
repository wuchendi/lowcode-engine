import { describe, expect, it } from 'vitest'
import { createSimulatorRenderer } from '../../src/simulator/simulator'
import { createStubDocument, createStubHost } from './stub-host'

describe('project utils and constants in the canvas', () => {
  it('come from the project schema, over the engine appHelper', () => {
    const doc = createStubDocument({ id: 'doc', fileName: 'index' })
    const host = createStubHost({
      documents: [doc],
      currentDocument: doc,
      appHelper: { utils: { double: () => 0, kept: () => 1 } },
      utils: [
        {
          name: 'double',
          type: 'function',
          content: { type: 'JSFunction', value: '(v) => v * 2' },
        },
      ],
      constants: { API: '/api' },
    })
    const simulator = createSimulatorRenderer(host)
    const { app } = simulator.documentInstances[0]
    expect((app.utils!.double as (v: number) => number)(2)).toBe(4)
    expect((app.utils!.kept as () => number)()).toBe(1)
    expect(app.constants).toEqual({ API: '/api' })
    simulator.dispose()
  })
})
