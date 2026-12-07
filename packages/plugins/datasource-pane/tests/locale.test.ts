// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { deriveFields, mergeSchema } from '../src/utils/form-schema'
import { createStateService } from '../src/utils/stateMachine'
import { state } from './engine-mock'

vi.mock('@cdlab996/lowcode-engine', () => import('./engine-mock'))

const fetchType = { type: 'fetch', schema: undefined as never }

function titles() {
  const { fields, lifecycles, lifecyclesTitle } = deriveFields(
    mergeSchema(fetchType),
  )
  return {
    id: fields.find((f) => f.path.join('.') === 'id')?.title,
    timeout: fields.find((f) => f.path.join('.') === 'options.timeout')?.title,
    dataHandler: lifecycles.find((f) => f.path.join('.') === 'dataHandler')
      ?.title,
    lifecyclesTitle,
  }
}

function dialogs() {
  const service = createStateService().start()
  service.send({
    type: 'UPDATE_DS',
    payload: [{ id: 'a', type: 'fetch' }] as never[],
  })
  service.send({ type: 'START_CREATE', dataSourceType: fetchType })
  const create = service.getSnapshot().context.detail
  service.send({ type: 'DETAIL_CANCEL' })
  service.send({
    type: 'START_VIEW',
    dataSourceId: 'a',
    dataSourceTypes: [fetchType],
  })
  const view = service.getSnapshot().context.detail
  service.stop()
  return {
    create: [create.title, create.okText],
    view: [view.title, view.cancelText],
  }
}

afterEach(() => {
  state.locale = 'zh-CN'
})

describe('form and dialog titles', () => {
  it('resolve to Chinese under zh-CN', () => {
    expect(titles()).toEqual({
      id: '数据源 ID',
      timeout: '超时时长（毫秒）',
      dataHandler: '请求成功对结果的处理函数',
      lifecyclesTitle: '添加数据处理函数',
    })
    expect(dialogs()).toEqual({
      create: ['创建数据源 fetch', '创建'],
      view: ['查看数据源', '关闭'],
    })
  })

  it('resolve to English under en-US', () => {
    state.locale = 'en-US'
    expect(titles()).toEqual({
      id: 'Data source ID',
      timeout: 'Timeout (ms)',
      dataHandler: 'Handle the response on success',
      lifecyclesTitle: 'Add data handlers',
    })
    expect(dialogs()).toEqual({
      create: ['Create data source fetch', 'Create'],
      view: ['View data source', 'Close'],
    })
  })
})
