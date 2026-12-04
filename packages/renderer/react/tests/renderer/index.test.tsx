import ReactRenderer from '../../src'
import renderer from '../core/utils/test-renderer'
import { uiComponents } from '../core/utils/ui-components'
import schema from './fixtures/schema/basic'

describe('React Renderer', () => {
  it('render basic case', () => {
    const components = uiComponents
    const content = <ReactRenderer schema={schema} components={components} />
    const tree = renderer.create(content).toJSON()
    expect(tree).toMatchSnapshot()
  })
})
