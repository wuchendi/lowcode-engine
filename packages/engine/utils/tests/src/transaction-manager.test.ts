import { TransactionManager } from '../../src/transaction-manager'

describe('TransactionManager', () => {
  it('tells the end of a transaction until the listener is released', () => {
    const transactions = new TransactionManager()
    const order: string[] = []
    const release = transactions.onEndTransaction(() => order.push('end'))
    transactions.executeTransaction(() => order.push('change'))
    expect(order).toEqual(['change', 'end'])
    release()
    transactions.executeTransaction(() => order.push('change'))
    expect(order).toEqual(['change', 'end', 'change'])
  })

  it('ends a transaction that throws', () => {
    const transactions = new TransactionManager()
    const end = vi.fn()
    transactions.onEndTransaction(end)
    expect(() =>
      transactions.executeTransaction(() => {
        throw new Error('failed')
      }),
    ).toThrow('failed')
    expect(end).toHaveBeenCalledTimes(1)
  })
})
