import { nextTick } from '@cdlab996/lowcode-shared'
import { act, cleanup, render } from '@testing-library/react'
import SimulatorRendererView from '../../../../src/simulator/renderer-view'
import { doc, rendererContainer } from '../../utils/host'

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
  doc.update(page('before'))
  const { container } = render(
    <SimulatorRendererView rendererContainer={rendererContainer} />,
  )
  await rerender()
  expect(container.querySelector('p')?.textContent).toBe('before')

  // As an undo does: the nodes change with their events off
  doc.schema = page('after')
  await rerender()
  expect(container.querySelector('p')?.textContent).toBe('after')
})
