import type { SinonFakeTimers } from 'sinon'
import sinon from 'sinon'
import { create } from '../../../src/runtime'
import type { ExecutionContext } from '../../_helpers/ava'
import test from '../../_helpers/ava'

import { dataSource } from './_datasource-runtime'
import { abnormalScene } from './_macro-abnormal'

test.before((t: ExecutionContext<{ clock: SinonFakeTimers }>) => {
  t.context.clock = sinon.useFakeTimers()
})

test.after((t: ExecutionContext<{ clock: SinonFakeTimers }>) => {
  t.context.clock.restore()
})

test(abnormalScene, {
  create,
  dataSource,
})
