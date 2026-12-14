import { nextTick } from '@cdlab996/lowcode-shared'
import { render } from '@testing-library/react'
import { act } from 'react'
import rendererContainer from '../../../../src/simulator/renderer'
import SimulatorRendererView from '../../../../src/simulator/renderer-view'
import { Text } from '../../utils/components'

describe('Base', () => {
  const renderView = () =>
    render(<SimulatorRendererView rendererContainer={rendererContainer} />)

  it('should be render NotFoundComponent', () => {
    const { asFragment } = renderView()
    expect(asFragment()).toMatchSnapshot()
  })

  it('should be render Text', async () => {
    const { asFragment } = renderView()
    // Register Text in the components map, then rebuild the components
    ;(rendererContainer as any)._componentsMap.value.Text = Text
    ;(rendererContainer as any).buildComponents()

    expect(!!(rendererContainer.components as any).Text).toBeTruthy()

    await act(async () => {
      rendererContainer.rerender()
      await nextTick()
    })

    expect(asFragment()).toMatchSnapshot()
  })
})
