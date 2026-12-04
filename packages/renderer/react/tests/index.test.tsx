import renderer from '../../react-core/tests/utils/test-renderer'
import { uiComponents } from '../../react-core/tests/utils/ui-components'
import ReactRenderer from '../src'
import schema from './fixtures/schema/basic'

describe('React Renderer', () => {
  it('render basic case', () => {
    const components = uiComponents
    const content = <ReactRenderer schema={schema} components={components} />
    const tree = renderer.create(content).toJSON()
    expect(tree).toMatchSnapshot()
  })
})
