import renderer from '../utils/test-renderer'
import '../utils/react-env-init'
import rendererFactory from '../../../src/core/renderer/renderer'
import components from '../utils/components'

const Renderer = rendererFactory()

function findStyle(css: string) {
  return Array.from(
    document.querySelectorAll('style[from="style-sheet"]'),
  ).find((style) => style.innerHTML === css)
}

describe('schema css', () => {
  it('removes the style element of the schema css on unmount', () => {
    const css = '.css-cleanup-ut { color: red; }'
    const schema = {
      componentName: 'Page',
      props: {},
      css,
      children: [],
    }

    const component = renderer.create(
      <Renderer schema={schema as any} components={components as any} />,
    )
    expect(findStyle(css)).toBeDefined()

    component.unmount()
    expect(findStyle(css)).toBeUndefined()
  })
})
