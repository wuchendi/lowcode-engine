import type { ReactNode } from 'react'
import { isValidElement } from 'react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

const state = vi.hoisted(() => ({ locale: 'en-US', success: vi.fn() }))

vi.mock('@cdlab996/lowcode-engine', () => ({
  common: {
    utils: {
      createIntl: (maps: Record<string, Record<string, string>>) => ({
        intl: (key: string) => maps[state.locale]?.[key] ?? `##intl@${key}##`,
      }),
    },
  },
}))

vi.mock('antd', () => ({ notification: { success: state.success } }))

/** The text a React element renders, without a DOM. */
function text(node: ReactNode): string {
  if (node == null || typeof node === 'boolean') return ''
  if (Array.isArray(node)) return node.map(text).join('')
  if (isValidElement<{ children?: ReactNode }>(node))
    return text(node.props.children)
  return String(node)
}

async function load(locale: string) {
  state.locale = locale
  vi.resetModules()
  return import('../src/notify')
}

beforeEach(() => state.success.mockReset())

describe('notifyInjected', () => {
  it('lists the injected plugins and setters in English under en-US', async () => {
    const { notifyInjected } = await load('en-US')
    notifyInjected('injectedPlugins', [
      ['designerPlugin', 'my-plugin'],
      ['setter', 'MySetter'],
    ])
    const { title, description } = state.success.mock.calls[0][0]
    expect(title).toBe('Successfully injected the following plugins')
    expect(text(description)).toBe('Designer plugin: my-pluginSetter: MySetter')
  })

  it('keeps the Chinese component notification under zh-CN', async () => {
    const { notifyInjected } = await load('zh-CN')
    notifyInjected('injectedComponents', [['component', 'Foo']])
    const { title, description } = state.success.mock.calls[0][0]
    expect(title).toBe('成功注入以下组件')
    expect(text(description)).toBe('组件：Foo')
  })
})
