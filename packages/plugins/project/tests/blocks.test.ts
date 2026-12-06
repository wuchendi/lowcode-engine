import { describe, expect, it, vi } from 'vitest'
import { createBlockStore, withoutIds } from '../src/utils/blocks'

const engineLocale = vi.hoisted(() => ({ current: 'zh-CN' }))

// The engine resolves i18n data for its active locale
vi.mock('@cdlab996/lowcode-engine', () => ({
  common: {
    utils: {
      createIntl: () => ({ intl: (key: string) => key }),
      intl: (data: unknown) =>
        data && typeof data === 'object' && (data as any).type === 'i18n'
          ? (data as Record<string, string>)[engineLocale.current]
          : data,
    },
  },
}))

const { defaultBlockName } = await import('../src/plugins/blocks')

function memoryStorage() {
  const items = new Map<string, string>()
  return {
    getItem: (key: string) => items.get(key) ?? null,
    setItem: (key: string, value: string) => void items.set(key, value),
  }
}

const button = {
  componentName: 'VanButton',
  id: 'node_1',
  props: {
    text: 'ok',
    icon: {
      type: 'JSSlot',
      value: [{ componentName: 'span', id: 'node_2', props: {} }],
    },
  },
  children: [{ componentName: 'span', id: 'node_3' }],
}

describe('withoutIds', () => {
  it('drops the node ids, slots included', () => {
    expect(withoutIds(button)).toEqual({
      componentName: 'VanButton',
      props: {
        text: 'ok',
        icon: { type: 'JSSlot', value: [{ componentName: 'span', props: {} }] },
      },
      children: [{ componentName: 'span' }],
    })
  })
})

describe('createBlockStore', () => {
  it('saves, lists and removes blocks', () => {
    const storage = memoryStorage()
    const store = createBlockStore(storage, 'blocks')
    const saved = store.save('Primary button', button)
    expect(saved.schema).toEqual(withoutIds(button))
    store.save('Second', { componentName: 'div' })
    expect(store.list().map((block) => block.name)).toEqual([
      'Primary button',
      'Second',
    ])
    // persisted
    expect(createBlockStore(storage, 'blocks').list()).toHaveLength(2)
    store.remove(saved.id)
    expect(store.list().map((block) => block.name)).toEqual(['Second'])
  })

  it('starts empty and ignores unreadable data', () => {
    const storage = memoryStorage()
    expect(createBlockStore(storage, 'blocks').list()).toEqual([])
    storage.setItem('blocks', '{not json')
    expect(createBlockStore(storage, 'blocks').list()).toEqual([])
  })
})

describe('defaultBlockName', () => {
  const buttonTitle = { type: 'i18n', 'zh-CN': '按钮', 'en-US': 'Button' }
  const node = (title: unknown) =>
    ({ title, componentName: 'VanButton' }) as never

  it('is the i18n title in English under en-US', () => {
    engineLocale.current = 'en-US'
    expect(defaultBlockName(node(buttonTitle))).toBe('Button')
  })

  it('is the i18n title in Chinese under zh-CN', () => {
    engineLocale.current = 'zh-CN'
    expect(defaultBlockName(node(buttonTitle))).toBe('按钮')
  })

  it('is a plain-string title as is', () => {
    engineLocale.current = 'en-US'
    expect(defaultBlockName(node('Primary button'))).toBe('Primary button')
  })

  it('falls back to the component name without a title', () => {
    expect(defaultBlockName(node(undefined))).toBe('VanButton')
    expect(defaultBlockName(node(''))).toBe('VanButton')
  })
})
