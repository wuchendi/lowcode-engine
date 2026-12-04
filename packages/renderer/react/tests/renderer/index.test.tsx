import { render } from '@testing-library/react'
import ReactRenderer from '../../src'
import { uiComponents } from '../core/utils/ui-components'
import schema from './fixtures/schema/basic'

describe('React Renderer', () => {
  it('render basic case', () => {
    const components = uiComponents
    const content = <ReactRenderer schema={schema} components={components} />
    const { asFragment } = render(content)
    expect(asFragment()).toMatchSnapshot()
  })
})
