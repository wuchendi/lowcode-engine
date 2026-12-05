// @vitest-environment jsdom
import './dom-setup'
import { EventEmitter } from 'node:events'
import * as React from 'react'
import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { afterEach, describe, expect, it, vi } from 'vitest'

const engineLocale = vi.hoisted(() => ({ current: 'zh-CN' }))

// The engine resolves i18n data for its active locale
vi.mock('@cdlab996/lowcode-engine', () => {
  const bus = new EventEmitter()
  return {
    common: {
      utils: {
        createIntl: (messages: Record<string, Record<string, string>>) => ({
          intl: (key: string) => messages[engineLocale.current][key],
          getLocale: () => engineLocale.current,
        }),
        intl: (data: unknown) =>
          data && typeof data === 'object' && (data as any).type === 'i18n'
            ? (data as Record<string, string>)[engineLocale.current]
            : data,
      },
    },
    event: {
      on: (name: string, listener: (...args: unknown[]) => void) =>
        bus.on(name, listener),
      off: (name: string, listener: (...args: unknown[]) => void) =>
        bus.off(name, listener),
    },
    project: { exportSchema: () => ({ componentsTree: [{}] }) },
    skeleton: { showPanel() {} },
  }
})

const { default: EventsSetter } = await import('../src/setter/events-setter')

let cleanup: (() => void) | undefined
afterEach(() => cleanup?.())

function renderEventMenu(description: unknown) {
  const container = document.createElement('div')
  document.body.append(container)
  const root = createRoot(container)
  act(() =>
    root.render(
      React.createElement(EventsSetter, {
        definition: [
          { type: 'events', list: [{ name: 'onClick', description }] },
        ],
        onChange() {},
      } as never),
    ),
  )
  act(() => {
    container.querySelector<HTMLInputElement>('input[type="radio"]')!.click()
  })
  cleanup = () => {
    act(() => root.unmount())
    container.remove()
  }
  return container.querySelector('.event-menu-helper')?.textContent
}

const clickDescription = {
  type: 'i18n',
  'zh-CN': '点击时',
  'en-US': 'On Click',
}

describe('EventsSetter event descriptions', () => {
  it('renders an i18n description in English under en-US', () => {
    engineLocale.current = 'en-US'
    expect(renderEventMenu(clickDescription)).toBe('On Click')
  })

  it('renders an i18n description in Chinese under zh-CN', () => {
    engineLocale.current = 'zh-CN'
    expect(renderEventMenu(clickDescription)).toBe('点击时')
  })

  it('renders a plain-string description as is', () => {
    engineLocale.current = 'en-US'
    expect(renderEventMenu('Fires on click')).toBe('Fires on click')
  })
})
