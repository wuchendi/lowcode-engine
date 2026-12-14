import { nextTick } from '@cdlab996/lowcode-shared'
import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { Renderer } from '../../src/runtime'

const expr = (value: string) => ({ type: 'JSExpression', value })

it('re-renders only the components that read a changed field', async () => {
  const renders = new Map<string, number>()
  const Cell = ({ id, value }: { id: string; value: unknown }) => {
    renders.set(id, (renders.get(id) ?? 0) + 1)
    return <i>{String(value)}</i>
  }
  const schema = {
    componentName: 'Page',
    state: { values: Array.from({ length: 1000 }, (_, i) => i), title: 't' },
    children: [
      {
        componentName: 'Cell',
        props: { id: 'title', value: expr('this.state.title') },
      },
      ...Array.from({ length: 1000 }, (_, i) => ({
        componentName: 'Cell',
        id: `c${i}`,
        props: { id: `c${i}`, value: expr(`this.state.values[${i}]`) },
      })),
    ],
  }
  let scope: any
  const container = document.createElement('div')
  const root = createRoot(container)
  await act(async () => {
    root.render(
      <Renderer
        schema={{
          ...schema,
          lifeCycles: {
            componentDidMount: {
              type: 'JSFunction',
              value: 'function () { this.utils.keep(this) }',
            },
          },
        }}
        components={{ Cell }}
        app={{
          locale: () => 'zh-CN',
          utils: { keep: (s: unknown) => (scope = s) },
        }}
      />,
    )
  })
  expect(renders.size).toBe(1001)
  renders.clear()

  await act(async () => {
    scope.setState({ title: 'changed' })
    await nextTick()
  })
  expect([...renders.keys()]).toEqual(['title'])
  expect(container.querySelector('i')?.textContent).toBe('changed')

  renders.clear()
  await act(async () => {
    scope.state.values[500] = 'x'
    await nextTick()
  })
  expect([...renders.keys()]).toEqual(['c500'])
  act(() => root.unmount())
})
