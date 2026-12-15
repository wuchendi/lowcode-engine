import { ref } from '@vue/reactivity'
import ResourceConsumer from '../../src/builtin-simulator/resource-consumer'

beforeEach(() => {
  vi.useFakeTimers()
})

afterEach(() => {
  vi.useRealTimers()
})

it('ResourceConsumer: consume, then listen', async () => {
  const con = new ResourceConsumer(() => ({ a: 1, b: 2 }))

  const mockFn = vi.fn()
  con.consume((data) => {
    mockFn(data)
  })

  await vi.advanceTimersByTimeAsync(1000)

  expect(mockFn).toHaveBeenCalledWith({ a: 1, b: 2 })
  con.consume(() => {})

  await con.waitFirstConsume()

  con.dispose()
})

it('ResourceConsumer: listen, then consume', async () => {
  const con = new ResourceConsumer(() => ({ a: 1, b: 2 }))

  con.waitFirstConsume()

  const mockFn = vi.fn()
  con.consume((data) => {
    mockFn(data)
  })

  await vi.advanceTimersByTimeAsync(1000)

  expect(mockFn).toHaveBeenCalledWith({ a: 1, b: 2 })
})

it('ResourceConsumer: another consumer, of a reloaded canvas, takes over', async () => {
  const data = ref(1)
  const con = new ResourceConsumer(() => data.value)
  const first = vi.fn(() => Promise.resolve())
  con.consume(first)
  await con.waitFirstConsume()

  let loaded = () => {}
  const second = vi.fn(
    () =>
      new Promise<void>((resolve) => {
        loaded = resolve
      }),
  )
  con.consume(second)
  expect(second).toHaveBeenCalledWith(1)
  const done = vi.fn()
  const waiting = con.waitFirstConsume().then(done)
  await vi.advanceTimersByTimeAsync(0)
  expect(done).not.toHaveBeenCalled()
  loaded()
  await waiting

  data.value = 2
  expect(second).toHaveBeenLastCalledWith(2)
  expect(first).toHaveBeenCalledTimes(1)
})
