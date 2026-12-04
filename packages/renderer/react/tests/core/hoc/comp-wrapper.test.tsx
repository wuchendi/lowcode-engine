import { Component, createElement } from 'react'
import '../utils/react-env-init'
import { compWrapper } from '../../../src/core/hoc'
import renderer from '../utils/test-renderer'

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

    const tree = renderer.create(createElement(Wrapped)).toJSON() as any
    spy.mockRestore()

    expect(tree.children).toEqual(['fault: boom'])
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
    const tree = renderer.create(createElement(Wrapped)).toJSON() as any
    spy.mockRestore()
    expect(tree.children).toEqual(['fault: boom'])
  })
})
