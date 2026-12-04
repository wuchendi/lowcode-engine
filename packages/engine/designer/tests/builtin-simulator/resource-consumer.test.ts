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

it('ResourceConsumer: consume, then listen, with a simulator renderer', async () => {
  const mockFn = vi.fn()
  const con = new ResourceConsumer(
    () => ({ a: 1, b: 2 }),
    () => {
      const o = { a: 3, b: 4 }
      mockFn(o)
      return o
    },
  )

  con.consume({ isSimulatorRenderer: true })

  await vi.advanceTimersByTimeAsync(1000)

  expect(mockFn).toHaveBeenCalledWith({ a: 3, b: 4 })
  con.consume(() => {})

  await con.waitFirstConsume()
})

it('ResourceConsumer: consume, then listen, with a simulator renderer and no consume', async () => {
  const mockFn = vi.fn()
  const con = new ResourceConsumer(() => ({ a: 1, b: 2 }))

  con.consume({ isSimulatorRenderer: true })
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
