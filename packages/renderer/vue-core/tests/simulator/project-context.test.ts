import { describe, expect, it } from 'vitest'
import { createSimulatorRenderer } from '../../src/simulator/simulator'
import { createStubDocument, createStubHost } from './stub-host'

describe('project utils and constants in the canvas', () => {
  it('come from the project schema, over the engine appHelper', () => {
    const doc = createStubDocument({ id: 'doc', fileName: 'index' })
    const host = createStubHost({ documents: [doc], currentDocument: doc })
    const fields: Record<string, unknown> = {
      config: { layout: {} },
      utils: [
        {
          name: 'double',
          type: 'function',
          content: { type: 'JSFunction', value: '(v) => v * 2' },
        },
      ],
      constants: { API: '/api' },
    }
    host.project.get = (key: string) => fields[key] as never
    const simulator = createSimulatorRenderer(host)
    const { scope } = simulator.documentInstances[0] as unknown as {
      scope: { utils: Record<string, unknown>; constants: object }
    }
    expect((scope.utils.double as (v: number) => number)(2)).toBe(4)
    expect(scope.constants).toEqual({ API: '/api' })
    simulator.dispose()
  })
})
