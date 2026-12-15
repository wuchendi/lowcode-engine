import { render } from '@testing-library/react'
import { Component, createRef, forwardRef, memo } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { buildComponents } from '../../src'

class ClassView extends Component {
  render() {
    return null
  }
}
const FunctionView = Object.assign(
  ({ text }: { text?: string }) => <b>{text}</b>,
  { displayName: 'FunctionView', Part: ClassView },
)
const RefView = forwardRef(() => null)

const globals = window as unknown as Record<string, unknown>
afterEach(() => {
  globals.Ui = undefined
})

describe('buildComponents', () => {
  it('finds the exports of the libraries', () => {
    globals.Ui = { ClassView, FunctionView }
    const npm = { package: 'ui', destructuring: true }
    const components = buildComponents(
      { ui: 'Ui' },
      {
        ClassView: { ...npm, exportName: 'ClassView' },
        'FunctionView.Part': {
          ...npm,
          exportName: 'FunctionView',
          subName: 'Part',
        },
        Missing: { ...npm, exportName: 'Missing' },
      },
    )
    expect(components).toEqual({ ClassView, 'FunctionView.Part': ClassView })
  })

  it('takes components and groups of components as they are', () => {
    const group = { FunctionView, RefView }
    const memoized = memo(ClassView)
    expect(
      buildComponents({}, { ClassView, RefView, memoized, group }),
    ).toEqual({ ClassView, RefView, memoized, group })
  })

  it('gives a component without a ref an instance, and its parts', () => {
    const { View } = buildComponents({}, { View: FunctionView })
    const ref = createRef<Component>()
    const { container } = render(<View ref={ref} text="shown" />)
    expect(container.innerHTML).toBe('<b>shown</b>')
    expect(ref.current).toBeInstanceOf(Component)
    expect(View.Part).toBe(ClassView)
    expect(View.displayName).toBe('FunctionView')
  })

  it('makes low-code components of their roots', () => {
    const root = { componentName: 'Component', fileName: 'Greeting' }
    const project = { componentsTree: [root], i18n: { 'zh-CN': {} } }
    const lowCode = vi.fn(() => ClassView)
    expect(buildComponents({}, { root, project }, lowCode)).toEqual({
      root: ClassView,
      project: ClassView,
    })
    expect(lowCode.mock.calls).toEqual([
      [root, root],
      [root, project],
    ])
    expect(buildComponents({}, { root })).toEqual({})
  })
})
