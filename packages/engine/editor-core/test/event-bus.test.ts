import { createModuleEventBus } from '../src/event-bus'

describe('EventBus', () => {
  describe('removeAllListeners', () => {
    it('removes the listeners of every event when called without an event', () => {
      const bus = createModuleEventBus('Test')
      const onA = vi.fn()
      const onB = vi.fn()
      bus.on('a', onA)
      bus.on('b', onB)

      bus.removeAllListeners()
      bus.emit('a')
      bus.emit('b')

      expect(onA).not.toHaveBeenCalled()
      expect(onB).not.toHaveBeenCalled()
    })

    it('removes only the listeners of the given event', () => {
      const bus = createModuleEventBus('Test')
      const onA = vi.fn()
      const onB = vi.fn()
      bus.on('a', onA)
      bus.on('b', onB)

      bus.removeAllListeners('a')
      bus.emit('a')
      bus.emit('b')

      expect(onA).not.toHaveBeenCalled()
      expect(onB).toHaveBeenCalledTimes(1)
    })
  })
})
