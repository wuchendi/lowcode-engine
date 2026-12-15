// @vitest-environment jsdom
import './dom-setup'
import * as React from 'react'
import { act } from 'react'
import type { Root } from 'react-dom/client'
import { createRoot } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const engine = await vi.hoisted(async () => {
  const { EventEmitter } = await import('node:events')
  const bus = new EventEmitter()
  const emitted: unknown[][] = []
  return {
    emitted,
    // the engine locale the setters' createIntl reads
    locale: 'zh-CN',
    events: {
      on: (name: string, listener: (...args: unknown[]) => void) => {
        bus.on(name, listener)
        return () => bus.off(name, listener)
      },
      emit: (name: string, ...args: unknown[]) => {
        emitted.push([name, ...args])
        bus.emit(name, ...args)
      },
    },
  }
})

vi.mock('@cdlab996/lowcode-engine', async () => {
  const { engineMock } = await import('./engine-mock')
  return engineMock(
    {
      events: engine.events,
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
    },
    () => engine.locale,
  )
})

const { events } = engine
const onBind = vi.fn()
const { default: EventBindDialog } = await import(
  '../src/plugin/plugin-event-bind-dialog'
)

const TEMPLATE = 'onClick(event,${extParams}){\n  console.log(event)\n}'

let container: HTMLDivElement
let root: Root

function open(isEdit = false) {
  act(() => {
    events.emit('eventBindDialog:open', {
      functionName: 'onClick',
      paramStr: '',
      isEdit,
      template: TEMPLATE,
      onBind,
    })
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
  engine.emitted.length = 0
  engine.locale = 'zh-CN'
  onBind.mockClear()
  container = document.createElement('div')
  document.body.appendChild(container)
  root = createRoot(container)
  act(() => {
    root.render(React.createElement(EventBindDialog))
  })
})

afterEach(() => {
  act(() => root.unmount())
  document.body.innerHTML = ''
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
    expect(onBind.mock.calls).toEqual([['onClick', undefined]])
    expect(engine.emitted).toContainEqual([
      'codeEditor:addFunction',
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
    expect(onBind.mock.calls).toEqual([['submit', undefined]])
    expect(engine.emitted.map(([name]) => name)).toEqual([
      'eventBindDialog:open',
    ])
  })

  it('renders only en-US texts in English', () => {
    engine.locale = 'en-US'
    open()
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
