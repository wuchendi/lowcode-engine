import type {
  IPublicModelDropLocation,
  IPublicModelLocateEvent,
  IPublicModelNode,
} from '@cdlab996/lowcode-types'
import DwellTimer from '../src/helper/dwell-timer'

const node = (id: string) => ({ id }) as unknown as IPublicModelNode
const event = (globalX: number) =>
  ({ globalX }) as unknown as IPublicModelLocateEvent
const location = (detail: object | undefined, e = event(0)) =>
  ({ detail, event: e }) as unknown as IPublicModelDropLocation

describe('DwellTimer', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })
  afterEach(() => {
    vi.useRealTimers()
  })

  it('decides on a node after the dwell time, with the latest event', () => {
    const decide = vi.fn()
    const timer = new DwellTimer(decide, 300)
    const a = node('a')

    timer.focus(a, event(1))
    vi.advanceTimersByTime(200)
    // focusing the same node again keeps the timer but updates the event
    timer.focus(a, event(2))
    vi.advanceTimersByTime(99)
    expect(decide).not.toHaveBeenCalled()
    vi.advanceTimersByTime(1)
    expect(decide).toHaveBeenCalledTimes(1)
    expect(decide).toHaveBeenCalledWith(a, event(2))

    vi.advanceTimersByTime(1000)
    expect(decide).toHaveBeenCalledTimes(1)
  })

  it('waits 500ms by default', () => {
    const decide = vi.fn()
    const timer = new DwellTimer(decide)
    timer.focus(node('a'), event(0))
    vi.advanceTimersByTime(499)
    expect(decide).not.toHaveBeenCalled()
    vi.advanceTimersByTime(1)
    expect(decide).toHaveBeenCalledTimes(1)
  })

  it('restarts on another node', () => {
    const decide = vi.fn()
    const timer = new DwellTimer(decide, 300)
    timer.focus(node('a'), event(0))
    vi.advanceTimersByTime(200)
    const b = node('b')
    timer.focus(b, event(0))
    vi.advanceTimersByTime(200)
    expect(decide).not.toHaveBeenCalled()
    vi.advanceTimersByTime(100)
    expect(decide).toHaveBeenCalledExactlyOnceWith(b, event(0))
  })

  it('decides on the same node again after a decision', () => {
    const decide = vi.fn()
    const timer = new DwellTimer(decide, 300)
    const a = node('a')
    timer.focus(a, event(0))
    vi.advanceTimersByTime(300)
    timer.focus(a, event(0))
    vi.advanceTimersByTime(300)
    expect(decide).toHaveBeenCalledTimes(2)
  })

  it('cancels on reset', () => {
    const decide = vi.fn()
    const timer = new DwellTimer(decide, 300)
    timer.focus(node('a'), event(0))
    timer.reset()
    vi.advanceTimersByTime(1000)
    expect(decide).not.toHaveBeenCalled()
  })

  describe('tryFocus', () => {
    it('focuses the node a children location focuses', () => {
      const decide = vi.fn()
      const timer = new DwellTimer(decide, 300)
      const a = node('a')
      const e = event(5)
      timer.tryFocus(
        location(
          { type: 'Children', index: 0, focus: { type: 'node', node: a } },
          e,
        ),
      )
      vi.advanceTimersByTime(300)
      expect(decide).toHaveBeenCalledExactlyOnceWith(a, e)
    })

    it.each([
      ['no location', null],
      ['a location without detail', location(undefined)],
      ['a location of another type', location({ type: 'Other' })],
      [
        'a children location focusing slots',
        location({ type: 'Children', index: null, focus: { type: 'slots' } }),
      ],
      [
        'a children location without focus',
        location({ type: 'Children', index: 0 }),
      ],
    ])('cancels on %s', (_, loc) => {
      const decide = vi.fn()
      const timer = new DwellTimer(decide, 300)
      timer.focus(node('a'), event(0))
      timer.tryFocus(loc)
      vi.advanceTimersByTime(1000)
      expect(decide).not.toHaveBeenCalled()
    })
  })
})
