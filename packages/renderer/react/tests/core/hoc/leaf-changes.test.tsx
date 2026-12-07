// Changes of a node in quick succession, with the real debounce
import { render } from '@testing-library/react'
import { act, createElement } from 'react'
import '../utils/react-env-init'
import { leafWrapper } from '../../../src/core/hoc/leaf'
import { parseData } from '../../../src/core/utils'
import Node from '../utils/node'

vi.unmock('lodash')

function setup(id: string) {
  const schema = { id, props: { a: 'a1', b: 'b1' } }
  const node: any = new Node(schema)
  const rerender = vi.fn()
  const baseRenderer: any = {
    __debug() {},
    __getComponentProps: (schema: any) => schema.props,
    __getSchemaChildrenVirtualDom: (schema: any) => schema.children,
    __parseData: (data: any, scope: any) => parseData(data, scope, {}),
    context: { engine: { createElement } },
    props: {
      __host: {},
      getNode: () => node,
      __container: { rerender, autoRepaintNode: true },
      documentId: 'changes',
    },
  }
  const Comp = leafWrapper(
    ({ a, b }: any) => <span>{`${a ?? '-'} ${b ?? '-'}`}</span>,
    { schema, baseRenderer, componentInfo: {}, scope: {} } as any,
  ) as any
  const { container } = render(
    <Comp _leaf={node} componentId={id} a="a1" b="b1" />,
  )
  const settle = () =>
    act(() => new Promise<void>((resolve) => setTimeout(resolve, 30)))
  return { node, container, rerender, settle }
}

describe('changes in quick succession', () => {
  it('every removed prop leaves the component', async () => {
    const { node, container, settle } = setup('removed')
    expect(container.textContent).toBe('a1 b1')

    node.schema.props = {}
    node.emitPropChange({ key: 'a', newValue: undefined }, true)
    node.emitPropChange({ key: 'b', newValue: undefined }, true)
    await settle()
    expect(container.textContent).toBe('- -')
  })

  it('a condition changes along with a prop', async () => {
    const { node, container, settle } = setup('condition')
    node.schema.condition = false
    node.emitPropChange({ key: '___condition___', newValue: false }, true)
    node.emitPropChange({ key: 'a', newValue: 'a2' })
    await settle()
    expect(container.textContent).toBe('')
  })

  it('a loop changes along with a prop', async () => {
    const { node, rerender, settle } = setup('loop')
    node.emitPropChange({ key: '___loop___', newValue: [1] }, true)
    node.emitPropChange({ key: 'a', newValue: 'a2' })
    await settle()
    expect(rerender).toHaveBeenCalled()
  })
})
