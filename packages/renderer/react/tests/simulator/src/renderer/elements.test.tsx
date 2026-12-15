import { act, render } from '@testing-library/react'
import SimulatorRendererView from '../../../../src/simulator/renderer-view'
import { doc, rendererContainer } from '../../utils/host'

describe('elements in the canvas', () => {
  const show = () => {
    doc.update({
      componentName: 'Page',
      id: 'page',
      props: {},
      children: [
        {
          componentName: 'iframe',
          id: 'frame',
          props: { src: 'about:blank', className: 'f', style: { width: 50 } },
        },
        {
          componentName: 'HtmlContent',
          id: 'html',
          props: { html: '<b>x</b>', className: 'h', sandbox: 'allow-scripts' },
        },
        {
          componentName: 'a',
          id: 'link',
          props: { href: '#x' },
          children: 'go',
        },
      ],
    })
    const view = render(
      <SimulatorRendererView rendererContainer={rendererContainer} />,
    )
    act(() => rendererContainer.rerender())
    return view.container
  }

  it('wraps iframes in an element of the node', () => {
    const container = show()
    const wrapper = container.querySelector<HTMLElement>('.f')!
    expect(wrapper.tagName).toBe('SPAN')
    expect(wrapper.classList.contains('lc-frame')).toBe(true)
    expect(wrapper.style.width).toBe('50px')
    expect(wrapper.querySelector('iframe')!.getAttribute('src')).toBe(
      'about:blank',
    )
    expect(
      rendererContainer.getClosestNodeInstance(wrapper as any)?.nodeId,
    ).toBe('frame')
    const html = container.querySelector<HTMLElement>('.h')!
    const inner = html.querySelector('iframe')!
    expect(inner.getAttribute('sandbox')).toBe('')
    expect(inner.getAttribute('srcdoc')).toBe('<b>x</b>')
    expect(rendererContainer.getClosestNodeInstance(html as any)?.nodeId).toBe(
      'html',
    )
  })

  it('does not follow links in design mode', () => {
    const link = show().querySelector('a')!
    expect(link.getAttribute('href')).toBe('#x')
    for (const type of ['click', 'auxclick']) {
      const event = new MouseEvent(type, { bubbles: true, cancelable: true })
      link.dispatchEvent(event)
      expect(event.defaultPrevented).toBe(true)
    }
  })
})
