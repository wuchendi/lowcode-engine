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
      emit: (name: string, ...args: unknown[]) =>
        bus.emit(`common:${name}`, ...args),
    },
    project: { exportSchema: () => ({ componentsTree: [{}] }) },
    skeleton: { showPanel() {} },
  }
})

const { event } = await import('@cdlab996/lowcode-engine')
const { default: EventsSetter } = await import('../src/setter/events-setter')
const { parseEventFunction } = await import(
  '../src/setter/events-setter/parse-event-function'
)

let cleanup: (() => void) | undefined
afterEach(() => cleanup?.())

/** The `selected` node and `field` the settings pane passes to a setter. */
function nodeMocks(
  props: Record<string, unknown>,
  extra: Record<string, unknown> = {},
) {
  const setExtraPropValue = vi.fn((name: string, value: unknown) => {
    extra[name] = value
  })
  const setPropValue = vi.fn((name: string, value: unknown) => {
    props[name] = value
  })
  const clearPropValue = vi.fn((name: string) => {
    delete props[name]
  })
  return {
    selected: {
      id: 'node_1',
      getPropValue: (name: string) => props[name],
      getExtraPropValue: (name: string) => extra[name],
      setExtraPropValue,
      document: { onChangeNodeProp: () => () => {} },
    },
    field: { top: { setPropValue, clearPropValue } },
  }
}

function renderSetter(
  definition: unknown[],
  props: Record<string, unknown>,
  extra?: Record<string, unknown>,
) {
  const container = document.createElement('div')
  document.body.append(container)
  const root = createRoot(container)
  const mocks = nodeMocks(props, extra)
  act(() =>
    root.render(
      React.createElement(EventsSetter, {
        definition,
        onChange() {},
        ...mocks,
      } as never),
    ),
  )
  cleanup = () => {
    act(() => root.unmount())
    container.remove()
  }
  const rows = () =>
    [...container.querySelectorAll('.ant-table-tbody tr.ant-table-row')].map(
      (tr) => tr.textContent,
    )
  return {
    container,
    rows,
    ...mocks.field.top,
    setExtraPropValue: mocks.selected.setExtraPropValue,
  }
}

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
        ...nodeMocks({}),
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
  return container
}

function renderEventMenuHelper(description: unknown) {
  return renderEventMenu(description).querySelector('.event-menu-helper')
    ?.textContent
}

const clickDescription = {
  type: 'i18n',
  'zh-CN': '点击时',
  'en-US': 'On Click',
}

describe('EventsSetter event descriptions', () => {
  it('renders an i18n description in English under en-US', () => {
    engineLocale.current = 'en-US'
    expect(renderEventMenuHelper(clickDescription)).toBe('On Click')
  })

  it('renders an i18n description in Chinese under zh-CN', () => {
    engineLocale.current = 'zh-CN'
    expect(renderEventMenuHelper(clickDescription)).toBe('点击时')
  })

  it('renders a plain-string description as is', () => {
    engineLocale.current = 'en-US'
    expect(renderEventMenuHelper('Fires on click')).toBe('Fires on click')
  })
})

describe('EventsSetter bound events', () => {
  it('lists a bound event by name without its i18n description', () => {
    engineLocale.current = 'en-US'
    const container = renderEventMenu(clickDescription)
    const item = container.querySelector<HTMLElement>('.event-menu-item')!
    act(() => item.click())
    // The menu opens the bind dialog, the row appears once the dialog binds
    act(() => {
      event.emit('event-setter.bindEvent', 'handleClick', undefined, 'onClick')
    })
    const row = container.querySelector('.event-table tbody .event-cell')
    expect(row?.textContent).toContain('onClick')
    const table = container.querySelector('.event-table')?.textContent ?? ''
    expect(table).not.toContain('[object Object]')
    expect(table).not.toMatch(/[\u4e00-\u9fff]/)
  })
})

const fn = (value: string) => ({ type: 'JSFunction', value })
const setterForm = (name: string, paramStr = '') =>
  `function(){return this.${name}.apply(this,Array.prototype.slice.call(arguments).concat([${paramStr}])) }`
const componentEvents = [
  { type: 'events', list: [{ name: 'onClick' }, { name: 'onChange' }] },
]

describe('parseEventFunction', () => {
  it('reads the method and params of the form the setter writes', () => {
    expect(parseEventFunction(setterForm('handle', '{ a: 1 }'))).toEqual({
      relatedEventName: 'handle',
      paramStr: '{ a: 1 }',
    })
    expect(parseEventFunction(setterForm('handle'))).toEqual({
      relatedEventName: 'handle',
      paramStr: undefined,
    })
  })

  it('reads the method of a plain call', () => {
    expect(parseEventFunction('function () {\n  this.increase();\n}')).toEqual({
      relatedEventName: 'increase',
    })
    expect(parseEventFunction('(e) => { this.save(e, 1) }')).toEqual({
      relatedEventName: 'save',
    })
  })

  it('reads nothing from a body without a this call', () => {
    expect(parseEventFunction('function () { console.log(1) }')).toEqual({})
  })
})

describe('EventsSetter bound events', () => {
  it('lists an event prop bound by the schema only', () => {
    engineLocale.current = 'en-US'
    const { rows } = renderSetter(componentEvents, {
      onClick: fn('function () {\n  this.increase();\n}'),
    })
    expect(rows()).toEqual([expect.stringMatching(/onClick.*increase/)])
  })

  it('lists the method of the form the setter writes', () => {
    engineLocale.current = 'en-US'
    const { rows } = renderSetter(componentEvents, {
      onChange: fn(setterForm('handleChange', '1')),
      title: 'not an event',
    })
    expect(rows()).toEqual([expect.stringMatching(/onChange.*handleChange/)])
  })

  it('keeps an unparseable function as a custom row', () => {
    engineLocale.current = 'en-US'
    const { rows } = renderSetter(componentEvents, {
      onClick: fn('function () { console.log(1) }'),
    })
    expect(rows()).toEqual([expect.stringMatching(/onClick.*Custom code/)])
  })

  it('lists native event props', () => {
    engineLocale.current = 'en-US'
    const { rows } = renderSetter([], {
      onMouseEnter: fn('function () { this.hover() }'),
    })
    expect(rows()).toEqual([expect.stringMatching(/onMouseEnter.*hover/)])
  })

  it('clears only the event prop when unbinding', () => {
    engineLocale.current = 'en-US'
    const { container, rows, clearPropValue, setPropValue } = renderSetter(
      componentEvents,
      {
        onClick: fn(setterForm('a')),
        onChange: fn(setterForm('b')),
      },
    )
    act(() => {
      container
        .querySelectorAll<HTMLElement>('.anticon-delete')[0]
        .dispatchEvent(new MouseEvent('click', { bubbles: true }))
    })
    expect(clearPropValue.mock.calls).toEqual([['onClick']])
    expect(setPropValue).not.toHaveBeenCalled()
    expect(rows()).toEqual([expect.stringMatching(/onChange/)])
  })

  it('clears a native event prop when unbinding', () => {
    engineLocale.current = 'en-US'
    const { container, clearPropValue } = renderSetter(
      [
        {
          type: 'nativeEvents',
          list: [{ name: 'Mouse', eventList: [{ name: 'onMouseEnter' }] }],
        },
      ],
      { onMouseEnter: fn(setterForm('hover')) },
    )
    act(() => {
      container
        .querySelector<HTMLElement>('.anticon-delete')!
        .dispatchEvent(new MouseEvent('click', { bubbles: true }))
    })
    expect(clearPropValue.mock.calls).toEqual([['onMouseEnter']])
  })

  it('writes only the event prop when binding', () => {
    engineLocale.current = 'en-US'
    const { rows, setPropValue, clearPropValue } = renderSetter(
      componentEvents,
      {},
    )
    act(() => {
      event.emit('event-setter.bindEvent', 'handleClick', '{ a: 1 }', 'onClick')
    })
    expect(setPropValue.mock.calls).toEqual([
      ['onClick', fn(setterForm('handleClick', '{ a: 1 }'))],
    ])
    expect(clearPropValue).not.toHaveBeenCalled()
    expect(rows()).toEqual([expect.stringMatching(/onClick.*handleClick/)])
  })
})

const lifeCycleEvents = [
  {
    type: 'lifeCycleEvent',
    list: [{ name: 'mounted' }, { name: 'created' }],
  },
]

describe('EventsSetter root lifecycles', () => {
  it('lists the lifecycles of the root', () => {
    engineLocale.current = 'en-US'
    const { rows } = renderSetter(
      lifeCycleEvents,
      {},
      { lifeCycles: { mounted: fn(setterForm('onMountedNew')) } },
    )
    expect(rows()).toEqual([expect.stringMatching(/mounted.*onMountedNew/)])
  })

  it('removes only the lifecycle when unbinding it', () => {
    engineLocale.current = 'en-US'
    const created = fn('function () { this.init() }')
    const { container, rows, clearPropValue, setPropValue, setExtraPropValue } =
      renderSetter(
        lifeCycleEvents,
        {},
        { lifeCycles: { mounted: fn(setterForm('load')), created } },
      )
    act(() => {
      container
        .querySelectorAll<HTMLElement>('.anticon-delete')[0]
        .dispatchEvent(new MouseEvent('click', { bubbles: true }))
    })
    expect(setExtraPropValue.mock.calls).toEqual([['lifeCycles', { created }]])
    expect(clearPropValue).not.toHaveBeenCalled()
    expect(setPropValue).not.toHaveBeenCalled()
    expect(rows()).toEqual([expect.stringMatching(/created.*init/)])
  })

  it('writes the lifecycle, not a prop, when binding it', () => {
    engineLocale.current = 'en-US'
    const created = fn('function () { this.init() }')
    const { rows, clearPropValue, setPropValue, setExtraPropValue } =
      renderSetter(lifeCycleEvents, {}, { lifeCycles: { created } })
    act(() => {
      event.emit('event-setter.bindEvent', 'load', undefined, 'mounted')
    })
    expect(setExtraPropValue.mock.calls).toEqual([
      ['lifeCycles', { created, mounted: fn(setterForm('load')) }],
    ])
    expect(setPropValue).not.toHaveBeenCalled()
    expect(clearPropValue).not.toHaveBeenCalled()
    expect(rows()).toEqual([
      expect.stringMatching(/created.*init/),
      expect.stringMatching(/mounted.*load/),
    ])
  })
})
