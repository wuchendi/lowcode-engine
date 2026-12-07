import { describe, expect, it, vi } from 'vitest'

const locale = vi.hoisted(() => ({ current: 'en-US' }))

// The engine's createIntl picks the map of the designer locale.
vi.mock('@cdlab996/lowcode-engine', () => ({
  common: {
    utils: {
      createIntl: (maps: Record<string, Record<string, string>>) => ({
        intl: (key: string) => maps[locale.current]?.[key] ?? `##intl@${key}##`,
      }),
    },
  },
}))

async function load(current: string) {
  locale.current = current
  vi.resetModules()
  return (await import('../src/locale')).intl
}

describe('essentials locale', () => {
  it('resolves English texts under en-US', async () => {
    const intl = await load('en-US')
    expect(intl('undo')).toBe('Undo')
    expect(intl('redo')).toBe('Redo')
    expect(intl('simulatorDescription')).toBe('Switch canvas size')
  })

  it('keeps the Chinese texts under zh-CN', async () => {
    const intl = await load('zh-CN')
    expect(intl('undo')).toBe('撤销')
    expect(intl('redo')).toBe('恢复')
    expect(intl('simulatorWidthPlaceholder')).toBe('请输入')
    expect(intl('simulatorDescription')).toBe('切换画布尺寸')
    expect(intl('refIdTip')).toBe('用于获取组件实例，调用物料内部方法')
    expect(intl('documentation')).toBe('使用文档')
  })
})
