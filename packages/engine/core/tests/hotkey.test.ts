import { fireEvent } from '@testing-library/react'
import { Hotkey } from '../src'

const press = (key: string) =>
  fireEvent.keyDown(document, { keyCode: key.toUpperCase().charCodeAt(0) })

describe('Hotkey', () => {
  let hotkey: Hotkey

  beforeEach(() => {
    vi.useFakeTimers()
    hotkey = new Hotkey()
    hotkey.mount(window)
  })
  afterEach(() => {
    hotkey.dispose()
    vi.useRealTimers()
  })

  it('a sequence starts over after a second', () => {
    const callback = vi.fn()
    hotkey.bind('g h', callback, 'keydown')
    press('g')
    vi.advanceTimersByTime(1100)
    press('h')
    expect(callback).not.toHaveBeenCalled()
    press('g')
    press('h')
    expect(callback).toHaveBeenCalledTimes(1)
  })

  it('dispose() stops listening on every window', () => {
    const callback = vi.fn()
    hotkey.bind('g', callback, 'keydown')
    const frame = document.body.appendChild(document.createElement('iframe'))
    hotkey.mount(frame.contentWindow!)
    hotkey.dispose()
    press('g')
    fireEvent.keyDown(frame.contentDocument!, { keyCode: 71 })
    expect(callback).not.toHaveBeenCalled()
    frame.remove()
  })
})
