import rendererContainer from '../../../../src/simulator/renderer'
import host from '../../utils/host'

describe('project utils and constants in the canvas', () => {
  it('come from the project schema', () => {
    const get = host.project.get
    const fields: Record<string, unknown> = {
      utils: [
        {
          name: 'double',
          type: 'function',
          content: { type: 'JSFunction', value: '(v) => v * 2' },
        },
      ],
      constants: { API: '/api' },
    }
    host.project.get = (key: string) => fields[key] ?? {}
    try {
      const { utils, constants } = rendererContainer.context
      expect(utils.double(2)).toBe(4)
      expect(constants).toEqual({ API: '/api' })
      // The canvas utils stay
      expect(utils.router.push).toBeTypeOf('function')
      expect(utils).not.toHaveProperty('legaoBuiltins')
    } finally {
      host.project.get = get
    }
  })
})
