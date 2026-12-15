import { host, rendererContainer } from '../../utils/host'

describe('project utils and constants in the canvas', () => {
  it('come from the project schema', () => {
    host.state.utils = [
      {
        name: 'double',
        type: 'function',
        content: { type: 'JSFunction', value: '(v) => v * 2' },
      },
    ]
    host.state.constants = { API: '/api' }
    const { utils, constants } = rendererContainer.context
    expect(utils.double(2)).toBe(4)
    expect(constants).toEqual({ API: '/api' })
    // The canvas utils stay
    expect(utils.router.push).toBeTypeOf('function')
  })

  it('open a document through the router util', () => {
    rendererContainer.context.utils.router.push('/', { a: 1 })
    expect(host.openDocument).toHaveBeenCalledWith('1')
  })
})
