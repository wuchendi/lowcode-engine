import { describe, expect, it, vi } from 'vitest'
import { createStateService } from '../src/utils/stateMachine'

vi.mock('@cdlab996/lowcode-engine', () => import('./engine-mock'))

describe('data source pane state', () => {
  it('runs the create, sort and import flows', () => {
    const service = createStateService().start()
    const list = [{ id: 'a', type: 'fetch' }] as never[]
    service.send({ type: 'UPDATE_DS', payload: list })
    expect(service.getSnapshot().context.dataSourceList).toBe(list)

    service.send({ type: 'START_CREATE', dataSourceType: { type: 'fetch' } })
    expect(service.getSnapshot().matches('detail.create')).toBe(true)
    service.send({ type: 'DETAIL_CANCEL' })
    expect(service.getSnapshot().value).toBe('idle')

    service.send({ type: 'START_SORT' })
    expect(service.getSnapshot().value).toBe('sort')
    service.send({ type: 'CANCEL_SORT' })

    service.send({ type: 'SHOW_IMPORT_DETAIL', pluginName: 'x' })
    expect(service.getSnapshot().matches('detail.import')).toBe(true)
    service.send({ type: 'FINISH_IMPORT', payload: [{ id: 'b' }] })
    expect(
      service.getSnapshot().context.dataSourceList.map((ds) => ds.id),
    ).toEqual(['a', 'b'])
    service.stop()
  })
})
