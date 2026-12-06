// @vitest-environment jsdom
import './dom-setup'
import { EventEmitter } from 'node:events'
import * as React from 'react'
import { act } from 'react'
import type { Root } from 'react-dom/client'
import { createRoot } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const engine = vi.hoisted(() => ({
  emitted: [] as unknown[][],
  panels: [] as string[],
  // the engine locale the setters' createIntl reads
  locale: 'zh-CN',
}))

vi.mock('@cdlab996/lowcode-engine', () => {
  const bus = new EventEmitter()
  return {
    common: {
      utils: {
        createIntl: (messages: Record<string, Record<string, string>>) => ({
          intl: (key: string, params: Record<string, unknown> = {}) =>
            messages[engine.locale][key].replace(/\{(\w+)\}/g, (_, name) =>
              String(params[name]),
            ),
          getLocale: () => engine.locale,
        }),
      },
    },
    event: {
      on: (name: string, listener: (...args: unknown[]) => void) =>
        bus.on(name, listener),
      emit: (name: string, ...args: unknown[]) => {
        engine.emitted.push([name, ...args])
        bus.emit(name, ...args)
      },
    },
    project: {
      exportSchema: () => ({
        componentsTree: [
          {
            componentName: 'Page',
            methods: {
              submit: { type: 'JSFunction', value: 'function () {}' },
            },
          },
        ],
      }),
    },
    skeleton: { showPanel: (name: string) => engine.panels.push(name) },
  }
})

const { event } = await import('@cdlab996/lowcode-engine')
const { default: EventBindDialog } = await import(
  '../src/plugin/plugin-event-bind-dialog'
)

const TEMPLATE = 'onClick(event,${extParams}){\n  console.log(event)\n}'

let container: HTMLDivElement
let root: Root

function open(isEdit = false, configEventData: object = {}) {
  act(() => {
    event.emit(
      'common:eventBindDialog.openDialog',
      'onClick',
      'event-setter',
      '',
      isEdit,
      'onClick',
      { template: TEMPLATE, ...configEventData },
    )
  })
}

function ok() {
  const button = [
    ...document.querySelectorAll('.ant-modal-footer button'),
    // antd spaces out two Chinese characters without the engine's ConfigProvider
  ].find(
    (b) => b.textContent?.replace(/\s/g, '') === '确定',
  ) as HTMLButtonElement
  act(() => button.click())
}

beforeEach(() => {
  // The dialog adds the new function to the code editor after a delay
  vi.useFakeTimers()
  engine.emitted.length = 0
  engine.locale = 'zh-CN'
  engine.panels.length = 0
  container = document.createElement('div')
  document.body.appendChild(container)
  root = createRoot(container)
  act(() => {
    root.render(
      React.createElement(EventBindDialog, {
        config: { pluginKey: 'eventBindDialog' },
      } as never),
    )
  })
})

afterEach(() => {
  act(() => root.unmount())
  document.body.innerHTML = ''
  vi.useRealTimers()
})

describe('EventBindDialog', () => {
  it('lists the methods of the page and proposes the event name', () => {
    open()
    const items = [
      ...document.querySelectorAll('.event-list .ant-menu-item'),
    ].map((item) => item.textContent)
    expect(items).toContain('submit')
    const input = document.querySelector(
      'input.event-name-input',
    ) as HTMLInputElement
    expect(input.value).toBe('onClick')
    // No props.xxx tip: Vue components emit events
    // the label of the event name
    const label = input.closest('.ant-flex')?.firstElementChild
    expect(label?.textContent).toBeTruthy()
    expect(label?.querySelector('.anticon-question-circle')).toBeNull()
  })

  it('binds a new method and adds it to the source panel', () => {
    open()
    ok()
    expect(engine.emitted).toContainEqual([
      'event-setter.bindEvent',
      'onClick',
      undefined,
      'onClick',
    ])
    expect(engine.panels).toEqual(['codeEditor'])
    vi.advanceTimersByTime(250)
    expect(engine.emitted).toContainEqual([
      'codeEditor.addFunction',
      {
        functionName: 'onClick',
        template: 'onClick(event){\n  console.log(event)\n}',
      },
    ])
  })

  it('binds an existing method without adding one', () => {
    open()
    const submit = [
      ...document.querySelectorAll('.event-list .ant-menu-item'),
    ].find((item) => item.textContent === 'submit') as HTMLElement
    act(() => submit.click())
    ok()
    expect(engine.emitted).toContainEqual([
      'event-setter.bindEvent',
      'submit',
      undefined,
      'onClick',
    ])
    vi.advanceTimersByTime(250)
    expect(engine.panels).toEqual([])
    expect(
      engine.emitted.some(([name]) => name === 'codeEditor.addFunction'),
    ).toBe(false)
  })

  it('renders only en-US texts in English', () => {
    engine.locale = 'en-US'
    // the dialog shows no material text: the event description stays out
    open(false, {
      name: 'onClick',
      description: { type: 'i18n', 'zh-CN': '点击时', 'en-US': 'On Click' },
    })
    const modal = document
      .querySelector('.ant-modal')!
      .cloneNode(true) as Element
    // the code editor's loading text comes from base-monaco-editor
    for (const loading of modal.querySelectorAll('.loading')) loading.remove()
    const text = modal.textContent ?? ''
    for (const label of [
      'Event binding',
      'Events',
      'New event',
      'Event name',
      'Extra parameters',
      'Cancel',
      'OK',
    ]) {
      expect(text).toContain(label)
    }
    expect(text).not.toMatch(/[\u4e00-\u9fff]/)
    expect(text).not.toContain('[object Object]')
  })
})
