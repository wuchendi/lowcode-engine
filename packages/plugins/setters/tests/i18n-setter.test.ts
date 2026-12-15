// @vitest-environment jsdom
import './dom-setup'
import * as React from 'react'
import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { describe, expect, it, vi } from 'vitest'

const engine = vi.hoisted(() => ({ i18n: undefined as unknown }))

vi.mock('@cdlab996/lowcode-engine', async () => {
  const { engineMock } = await import('./engine-mock')
  return engineMock({
    project: {
      exportSchema: () => ({ i18n: {} }),
      setI18n: (i18n: unknown) => {
        engine.i18n = i18n
      },
    },
  })
})

const { default: I18nSetter } = await import('../src/setter/i18n-setter')

describe('I18nSetter', () => {
  it('creates a new key with empty texts in an empty project', () => {
    const container = document.createElement('div')
    document.body.append(container)
    const root = createRoot(container)
    const onChange = vi.fn()
    act(() => root.render(React.createElement(I18nSetter, { onChange })))

    act(() => (container.querySelector('.i18n-icon') as HTMLElement).click())
    act(() =>
      (document.querySelector('.new-i18n-button') as HTMLElement).click(),
    )

    const [key] = Object.keys((engine.i18n as any)['zh-CN'])
    expect(engine.i18n).toEqual({
      'zh-CN': { [key]: '' },
      'en-US': { [key]: '' },
    })
    expect(onChange).toHaveBeenCalledWith({
      type: 'i18n',
      key,
      'zh-CN': '',
      'en-US': '',
    })
    act(() => root.unmount())
    container.remove()
  })
  it('removes the value when cleared', () => {
    const onChange = vi.fn()
    const setter = new I18nSetter({ onChange } as never)
    setter.setState = () => {}
    setter.clearI18n()
    expect(onChange.mock.calls).toEqual([[undefined]])
  })
})
