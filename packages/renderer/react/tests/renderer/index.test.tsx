import { render } from '@testing-library/react'
import { Renderer } from '../../src/runtime'
import schema from './fixtures/schema/basic'
import { uiComponents } from './fixtures/ui-components'

describe('React Renderer', () => {
  it('render basic case', () => {
    const components = uiComponents
    const content = (
      <Renderer
        schema={schema as never}
        components={components}
        app={{ locale: () => 'zh-CN' }}
      />
    )
    const { asFragment } = render(content)
    expect(asFragment()).toMatchSnapshot()
  })
})
