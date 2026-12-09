import { fireEvent, render, screen } from '@testing-library/react'
import { createElement, useEffect } from 'react'
import ReactRenderer from '../../src'

const expr = (value: string) => ({ type: 'JSExpression', value })
const func = (value: string) => ({ type: 'JSFunction', value })

describe('a page without node ids', () => {
  it('mounts its components once', () => {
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
    render(createElement(ReactRenderer as any, { schema, components }))
    fireEvent.click(screen.getByText('A0'))
    fireEvent.click(screen.getByText('A1'))
    expect(screen.getByText('A2')).toBeTruthy()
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
    render(createElement(ReactRenderer as any, { schema, components: { Btn } }))
    fireEvent.click(screen.getByText('y0'))
  }

  it.each([
    'function () { this.setState({ n: this.index + 1 }) }',
    '() => { this.setState({ n: this.index + 1 }) }',
    'function () { [0].forEach(function () { this.setState({ n: this.index + 1 }) }) }',
  ])('run in the scope of their node: %s', (value) => {
    click(value)
    expect(screen.getByText('y2')).toBeTruthy()
  })
})
