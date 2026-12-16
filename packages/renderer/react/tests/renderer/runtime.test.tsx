import { fireEvent, render, screen } from '@testing-library/react'
import { createElement, useEffect } from 'react'
import { Renderer } from '../../src/runtime'

const app = { locale: () => 'zh-CN' }

const expr = (value: string) => ({ type: 'JSExpression', value })
const func = (value: string) => ({ type: 'JSFunction', value })

describe('a page without node ids', () => {
  it('mounts its components once', async () => {
    const mounts: string[] = []
    const track = (name: string) => (props: any) => {
      useEffect(() => void mounts.push(name), [])
      return createElement('button', props)
    }
    const schema: any = {
      componentName: 'Page',
      props: {},
      state: { n: 0 },
      children: [
        {
          componentName: 'A',
          props: {
            onClick: func(
              'function () { this.setState({ n: this.state.n + 1 }) }',
            ),
          },
          children: [expr('"A" + this.state.n')],
        },
        { componentName: 'B', props: {}, children: 'B' },
      ],
    }
    const components = { A: track('A'), B: track('B') }
    render(createElement(Renderer, { schema, components, app }))
    fireEvent.click(screen.getByText('A0'))
    fireEvent.click(await screen.findByText('A1'))
    expect(await screen.findByText('A2')).toBeTruthy()
    expect(mounts.sort()).toEqual(['A', 'B'])
  })
})

describe('function props', () => {
  const click = (value: string) => {
    const schema: any = {
      componentName: 'Page',
      props: {},
      state: { n: 0, list: ['x', 'y'] },
      children: [
        {
          componentName: 'Btn',
          loop: expr('this.state.list'),
          props: { onClick: func(value) },
          children: [expr('this.item + this.state.n')],
        },
      ],
    }
    const Btn = (props: any) => createElement('button', props)
    render(createElement(Renderer, { schema, components: { Btn }, app }))
    fireEvent.click(screen.getByText('y0'))
  }

  it.each([
    'function () { this.setState({ n: this.index + 1 }) }',
    '() => { this.setState({ n: this.index + 1 }) }',
    'function () { [0].forEach(function () { this.setState({ n: this.index + 1 }) }) }',
  ])('run in the scope of their node: %s', async (value) => {
    click(value)
    expect(await screen.findByText('y2')).toBeTruthy()
  })
})

describe('componentDidUpdate', () => {
  const page = (children: unknown[], log: () => void) => {
    const schema: any = {
      componentName: 'Page',
      props: {},
      state: { n: 0 },
      lifeCycles: {
        componentDidUpdate: func('function () { this.utils.log() }'),
      },
      children: [
        {
          componentName: 'button',
          props: {
            onClick: func(
              'function () { this.setState({ n: this.state.n + 1 }) }',
            ),
          },
          children: 'add',
        },
        ...children,
      ],
    }
    const Box = ({ title }: any) => createElement('p', null, title)
    return render(
      createElement(Renderer, {
        schema,
        components: { Box },
        app: { ...app, utils: { log } },
      }),
    )
  }

  it.each([
    ['a child', { componentName: 'p', children: [expr('"n" + this.state.n')] }],
    [
      'the content of a slot',
      {
        componentName: 'Box',
        props: {
          title: { type: 'JSSlot', value: [expr('"n" + this.state.n')] },
        },
      },
    ],
  ])('runs after an update of %s', async (_, child) => {
    const log = vi.fn()
    const { unmount } = page([child], log)
    await screen.findByText('n0')
    expect(log).not.toHaveBeenCalled()
    fireEvent.click(screen.getByText('add'))
    await screen.findByText('n1')
    await vi.waitFor(() => expect(log).toHaveBeenCalledTimes(1))
    fireEvent.click(screen.getByText('add'))
    await screen.findByText('n2')
    await vi.waitFor(() => expect(log).toHaveBeenCalledTimes(2))
    unmount()
    expect(log).toHaveBeenCalledTimes(2)
  })
})

describe('a component that throws', () => {
  it('leaves the rest of the page and comes back with other props', async () => {
    const report = vi.spyOn(console, 'error').mockImplementation(() => {})
    const caught = vi.fn()
    const List = ({ items }: any) =>
      createElement(
        'p',
        null,
        items.map((item: string) => item),
      )
    const schema: any = {
      componentName: 'Page',
      props: {},
      state: { items: ['one'] },
      lifeCycles: {
        componentDidCatch: func('function (e) { this.utils.caught(e.name) }'),
      },
      children: [
        {
          componentName: 'button',
          props: {
            onClick: func('function () { this.setState({ items: {} }) }'),
          },
          children: 'break',
        },
        {
          componentName: 'button',
          props: {
            onClick: func('function () { this.setState({ items: ["two"] }) }'),
          },
          children: 'repair',
        },
        { componentName: 'List', props: { items: expr('this.state.items') } },
      ],
    }
    render(
      createElement(Renderer, {
        schema,
        components: { List },
        app: { ...app, utils: { caught } },
      }),
    )
    await screen.findByText('one')
    fireEvent.click(screen.getByText('break'))
    await vi.waitFor(() => expect(screen.queryByText('one')).toBeNull())
    expect(caught).toHaveBeenCalledExactlyOnceWith('TypeError')
    fireEvent.click(screen.getByText('repair'))
    expect(await screen.findByText('two')).toBeTruthy()
    report.mockRestore()
  })
})
