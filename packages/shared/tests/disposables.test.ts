import { describe, expect, it, vi } from 'vitest'
import { Disposables } from '../src'

describe('Disposables', () => {
  it('releases once, in reverse order', () => {
    const order: number[] = []
    const scope = new Disposables()
    scope.add(() => order.push(1))
    scope.add(() => order.push(2))
    expect(scope.disposed).toBe(false)
    scope.dispose()
    scope.dispose()
    expect(order).toEqual([2, 1])
    expect(scope.disposed).toBe(true)
  })

  it('releases one early, and not again with the rest', () => {
    const early = vi.fn()
    const rest = vi.fn()
    const scope = new Disposables()
    const release = scope.add(early)
    scope.add(rest)
    release()
    release()
    expect(early).toHaveBeenCalledTimes(1)
    expect(rest).not.toHaveBeenCalled()
    scope.dispose()
    release()
    expect(early).toHaveBeenCalledTimes(1)
    expect(rest).toHaveBeenCalledTimes(1)
  })

  it('keeps apart two additions of the same function', () => {
    const release = vi.fn()
    const scope = new Disposables()
    scope.add(release)
    scope.add(release)
    scope.dispose()
    expect(release).toHaveBeenCalledTimes(2)
  })

  it('releases right away what is added after the dispose', () => {
    const late = vi.fn()
    const scope = new Disposables()
    scope.dispose()
    scope.add(late)
    expect(late).toHaveBeenCalledTimes(1)
  })

  it('releases what is added during the dispose', () => {
    const late = vi.fn()
    const scope = new Disposables()
    scope.add(() => scope.add(late))
    scope.dispose()
    expect(late).toHaveBeenCalledTimes(1)
  })

  it('goes on when a release throws, then throws its error', () => {
    const error = new Error('broken')
    const first = vi.fn()
    const scope = new Disposables()
    scope.add(first)
    scope.add(() => {
      throw error
    })
    expect(() => scope.dispose()).toThrow(error)
    expect(first).toHaveBeenCalledTimes(1)
    expect(() => scope.dispose()).not.toThrow()
  })

  it('throws the errors of several releases together', () => {
    const errors = [new Error('a'), new Error('b')]
    const scope = new Disposables()
    for (const error of errors)
      scope.add(() => {
        throw error
      })
    let thrown: unknown
    try {
      scope.dispose()
    } catch (error) {
      thrown = error
    }
    expect(thrown).toBeInstanceOf(AggregateError)
    expect((thrown as AggregateError).errors).toEqual([errors[1], errors[0]])
  })
})
