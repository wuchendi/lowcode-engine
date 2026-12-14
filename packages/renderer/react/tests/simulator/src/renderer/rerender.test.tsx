import { nextTick } from '@cdlab996/lowcode-shared'
import { act, cleanup, render } from '@testing-library/react'
import rendererContainer from '../../../../src/simulator/renderer'
import SimulatorRendererView from '../../../../src/simulator/renderer-view'
import host from '../../utils/host'

afterEach(cleanup)

const page = (text: string) => ({
  componentName: 'Page',
  id: 'page',
  props: {},
  children: [{ componentName: 'p', id: 'text', children: text }],
})

const rerender = () =>
  act(async () => {
    rendererContainer.rerender()
    await nextTick()
  })

it('renders the schemas anew, changed without node events', async () => {
  host.mockSchema(page('before'))
  // The designer keeps one node per id
  const nodes = new Map<string, unknown>()
  host.project.documents[0].getNode = (id: string) => {
    if (!nodes.has(id)) nodes.set(id, host.fakeNode(id))
    return nodes.get(id)
  }
  const { container } = render(
    <SimulatorRendererView rendererContainer={rendererContainer} />,
  )
  await rerender()
  expect(container.querySelector('p')?.textContent).toBe('before')

  // As an undo does: the nodes change with their events off
  host.schema = page('after')
  await rerender()
  expect(container.querySelector('p')?.textContent).toBe('after')
})
