import { describe, expect, it, vi } from 'vitest'
import { nextTick, queueJob } from '../src'

describe('queueJob', () => {
  it('runs a job once per microtask, however often it is queued', async () => {
    const job = vi.fn()
    queueJob(job)
    queueJob(job)
    expect(job).not.toHaveBeenCalled()
    await nextTick()
    expect(job).toHaveBeenCalledTimes(1)
  })

  it('runs a job queued by another job in the same flush', async () => {
    const order: string[] = []
    const second = () => order.push('second')
    queueJob(() => {
      order.push('first')
      queueJob(second)
    })
    await nextTick()
    expect(order).toEqual(['first', 'second'])
  })

  it('resolves nextTick with nothing queued', async () => {
    await expect(nextTick()).resolves.toBeUndefined()
  })
})
