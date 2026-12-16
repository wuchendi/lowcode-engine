import { EngineConfig } from '@cdlab996/lowcode-engine-core'
import { CanvasOptions } from '../../src/canvas/options'

describe('CanvasOptions', () => {
  it('what was set before the view is there stays', () => {
    const options = new CanvasOptions(new EngineConfig())
    options.assign({ locale: 'en-US', environment: ['vue'] as never })
    options.assignFromView({ locale: '', device: 'default' })
    expect(options.all).toEqual({
      locale: 'en-US',
      environment: ['vue'],
      device: 'default',
    })
  })

  it('a later prop of the view counts when it changes', () => {
    const options = new CanvasOptions(new EngineConfig())
    options.assignFromView({ device: 'default', locale: '' })
    options.assign({ device: 'phone' })
    options.assignFromView({ device: 'default', locale: 'en-US' })
    expect([options.device, options.locale]).toEqual(['phone', 'en-US'])
    options.assignFromView({ device: 'tablet', locale: 'en-US' })
    expect(options.device).toBe('tablet')
  })
})
