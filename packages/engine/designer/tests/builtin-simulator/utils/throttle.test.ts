import '../../fixtures/disable-raf'
import { throttle } from '../../../src/builtin-simulator/utils/throttle'

const cb = vi.fn()

describe('throttle', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('simple', () => {
    const fn = throttle(cb, 1000)
    fn()

    expect(cb).toBeCalledTimes(1)

    vi.advanceTimersByTime(200)
    fn()

    vi.advanceTimersByTime(400)
    fn()
    expect(cb).toBeCalledTimes(1)
  })
})
