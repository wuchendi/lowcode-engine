import { describe, expect, it, vi } from 'vitest'
import { EventEmitter } from '../../src/event-emitter'

describe('EventEmitter', () => {
  it('calls listeners in registration order with the emitted arguments', () => {
    const emitter = new EventEmitter()
    const calls: string[] = []
    emitter.on('a', (x: number, y: string) => calls.push(`first ${x} ${y}`))
    emitter.on('a', (x: number, y: string) => calls.push(`second ${x} ${y}`))
    expect(emitter.emit('a', 1, 'b')).toBe(true)
    expect(calls).toEqual(['first 1 b', 'second 1 b'])
  })

  it('emit returns false when nobody listens', () => {
    expect(new EventEmitter().emit('missing')).toBe(false)
  })

  it('on returns a disposer', () => {
    const emitter = new EventEmitter()
    const fn = vi.fn()
    const dispose = emitter.on('a', fn)
    dispose()
    emitter.emit('a')
    expect(fn).not.toHaveBeenCalled()
  })

  it('off and removeListener remove one registration', () => {
    const emitter = new EventEmitter()
    const fn = vi.fn()
    emitter.on('a', fn)
    emitter.on('a', fn)
    emitter.off('a', fn)
    emitter.emit('a')
    expect(fn).toHaveBeenCalledTimes(1)
    emitter.removeListener('a', fn)
    emitter.emit('a')
    expect(fn).toHaveBeenCalledTimes(1)
    expect(emitter.listenerCount('a')).toBe(0)
  })

  it('once fires a single time and can be removed by the original listener', () => {
    const emitter = new EventEmitter()
    const fn = vi.fn()
    emitter.once('a', fn)
    emitter.emit('a', 1)
    emitter.emit('a', 2)
    expect(fn).toHaveBeenCalledTimes(1)
    expect(fn).toHaveBeenCalledWith(1)

    const other = vi.fn()
    emitter.once('b', other)
    emitter.off('b', other)
    emitter.emit('b')
    expect(other).not.toHaveBeenCalled()
  })

  it('prependListener runs before existing listeners', () => {
    const emitter = new EventEmitter()
    const calls: string[] = []
    emitter.on('a', () => calls.push('on'))
    emitter.prependListener('a', () => calls.push('prepended'))
    emitter.emit('a')
    expect(calls).toEqual(['prepended', 'on'])
  })

  it('listeners removed during emit still run for the current emit', () => {
    const emitter = new EventEmitter()
    const second = vi.fn()
    emitter.on('a', () => emitter.off('a', second))
    emitter.on('a', second)
    emitter.emit('a')
    expect(second).toHaveBeenCalledTimes(1)
    emitter.emit('a')
    expect(second).toHaveBeenCalledTimes(1)
  })

  it('removeAllListeners clears one event or all events', () => {
    const emitter = new EventEmitter()
    emitter.on('a', () => {})
    emitter.on('b', () => {})
    emitter.removeAllListeners('a')
    expect(emitter.listenerCount('a')).toBe(0)
    expect(emitter.listenerCount('b')).toBe(1)
    emitter.removeAllListeners()
    expect(emitter.listenerCount('b')).toBe(0)
  })

  it('warns once when an event exceeds the max listener count', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const emitter = new EventEmitter()
    emitter.setMaxListeners(1)
    emitter.on('a', () => {})
    expect(warn).not.toHaveBeenCalled()
    emitter.on('a', () => {})
    emitter.on('a', () => {})
    expect(warn).toHaveBeenCalledTimes(1)

    warn.mockClear()
    const unlimited = new EventEmitter()
    unlimited.setMaxListeners(0)
    for (let i = 0; i < 200; i++) unlimited.on('a', () => {})
    expect(warn).not.toHaveBeenCalled()
    warn.mockRestore()
  })
})
