// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'

async function load() {
  vi.resetModules()
  return import('../src/locale')
}

afterEach(() => window.localStorage.clear())

describe('base-monaco-editor locale', () => {
  it('follows the designer language stored in lowcode-config', async () => {
    window.localStorage.setItem(
      'lowcode-config',
      JSON.stringify({ locale: 'en-US' }),
    )
    expect((await load()).intl('editorInitializing')).toBe(
      'Initializing Editor',
    )
  })

  it('accepts the underscore form of the locale', async () => {
    window.localStorage.setItem(
      'lowcode-config',
      JSON.stringify({ locale: 'en_US' }),
    )
    expect((await load()).intl('editorInitializing')).toBe(
      'Initializing Editor',
    )
  })

  it('falls back to zh-CN without a stored or known locale', async () => {
    expect((await load()).intl('editorInitializing')).toBe('编辑器初始化中')
    window.localStorage.setItem('lowcode-config', '{broken')
    expect((await load()).intl('editorInitializing')).toBe('编辑器初始化中')
    window.localStorage.setItem(
      'lowcode-config',
      JSON.stringify({ locale: 'ja-JP' }),
    )
    expect((await load()).intl('editorInitializing')).toBe('编辑器初始化中')
  })
})
