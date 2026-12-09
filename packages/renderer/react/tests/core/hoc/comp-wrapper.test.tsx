import { render } from '@testing-library/react'
import { Component, createElement } from 'react'
import '../utils/react-env-init'
import { compWrapper } from '../../../src/core/hoc'

const Fault = (props: any) =>
  createElement('div', null, `fault: ${props.error?.message}`)

const options: any = {
  baseRenderer: {
    context: {
      engine: { createElement, getFaultComponent: () => Fault },
    },
  },
  schema: { id: 'node_1' },
}

const Throws = () => {
  throw new Error('boom')
}

describe('compWrapper', () => {
  it('renders the fault component when a child of a class component throws', () => {
    class Container extends Component<any> {
      render() {
        return createElement('div', null, createElement(Throws))
      }
    }
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {})
    const Wrapped = compWrapper(Container, options)
    expect(Wrapped).toBe(Container)

    const { container } = render(createElement(Wrapped))
    spy.mockRestore()

    expect(container.innerHTML).toBe('<div>fault: boom</div>')
  })

  it('keeps one wrapper per component, with or without node ids', () => {
    const A = () => createElement('i')
    const B = () => createElement('b')
    const wrap = (Comp: any) => compWrapper(Comp, { ...options, schema: {} })
    const WrappedA = wrap(A)
    expect(wrap(B)).not.toBe(WrappedA)
    expect(wrap(A)).toBe(WrappedA)
  })

  it('wraps a component given as a tag name', () => {
    const { container } = render(createElement(compWrapper('div', options)))
    expect(container.innerHTML).toBe('<div></div>')
  })

  it('renders the fault component of its own renderer', () => {
    const wrapIn = (text: string) =>
      compWrapper(Throws, {
        ...options,
        baseRenderer: {
          context: {
            engine: {
              createElement,
              getFaultComponent: () => () => createElement('p', null, text),
            },
          },
        },
      })
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {})
    const first = render(createElement(wrapIn('first')))
    const second = render(createElement(wrapIn('second')))
    spy.mockRestore()
    expect(first.container.innerHTML).toBe('<p>first</p>')
    expect(second.container.innerHTML).toBe('<p>second</p>')
  })

  it('keeps the error state of the component', () => {
    class Boundary extends Component<any, any> {
      static getDerivedStateFromError() {
        return { own: true }
      }
      render() {
        return createElement('div', null, createElement(Throws))
      }
    }
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {})
    const Wrapped = compWrapper(Boundary, {
      ...options,
      schema: { id: 'node_2' },
    })
    expect(Boundary.getDerivedStateFromError()).toMatchObject({
      own: true,
      engineRenderError: true,
    })
    const { container } = render(createElement(Wrapped))
    spy.mockRestore()
    expect(container.innerHTML).toBe('<div>fault: boom</div>')
  })
})
