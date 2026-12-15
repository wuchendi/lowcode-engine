import { describe, expect, it } from 'vitest'
import { computed, nextTick } from 'vue'
import { createSimulatorRenderer } from '../../src/simulator/simulator'
import { createStubDocument, createStubHost } from './stub-host'

describe('project messages in the canvas', () => {
  it('come from the project (project.i18n)', async () => {
    const doc = createStubDocument({ id: 'doc', fileName: 'index' })
    const host = createStubHost({ documents: [doc], currentDocument: doc })
    const simulator = createSimulatorRenderer(host)
    host.state.messages = {
      'en-US': { hello: 'Hello' },
      'zh-CN': { hello: '你好' },
    }
    await nextTick()
    expect(simulator.documentInstances[0].app.messages).toEqual({
      'en-US': { hello: 'Hello' },
      'zh-CN': { hello: '你好' },
    })
    simulator.dispose()
  })

  it('follow the locale of the host', async () => {
    const doc = createStubDocument({ id: 'doc', fileName: 'index' })
    const host = createStubHost({ documents: [doc], currentDocument: doc })
    const simulator = createSimulatorRenderer(host)
    const { app } = simulator.documentInstances[0]
    const locale = computed(() => app.locale())
    expect(locale.value).toBe('zh-CN')

    host.state.locale = 'en-US'
    await nextTick()
    expect(locale.value).toBe('en-US')
    simulator.dispose()
  })
})
