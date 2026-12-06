import { afterEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import { getAdapter } from '../../src'
import { createSimulatorRenderer } from '../../src/simulator/simulator'
import { SimulatorRendererView } from '../../src/simulator/simulator-view'
import { createStubDocument, createStubHost } from './stub-host'

const schema = {
  componentName: 'Page',
  id: 'page',
  children: [
    {
      componentName: 'iframe',
      id: 'frame',
      props: { src: 'about:blank', className: 'f', style: { width: '50px' } },
    },
    {
      componentName: 'HtmlContent',
      id: 'html',
      props: {
        html: '<b>x</b>',
        className: 'h',
        sandbox: 'allow-scripts',
        domProps: { innerHTML: 'evil' },
      },
    },
    { componentName: 'a', id: 'link', props: { href: '#x' }, children: 'go' },
  ],
}

describe('elements in the canvas', () => {
  const disposers: Array<() => void> = []
  afterEach(() => {
    for (const dispose of disposers.splice(0)) dispose()
  })

  async function canvas() {
    const doc = createStubDocument({ id: 'doc', fileName: 'index', schema })
    const host = createStubHost({ documents: [doc], currentDocument: doc })
    host.designer.componentsMap = {
      iframe: { componentName: 'iframe', package: 'iframe' },
    } as never
    const simulator = createSimulatorRenderer(host)
    const container = document.createElement('div')
    container.appendChild(document.createElement('div'))
    document.body.appendChild(container)
    const app = getAdapter().mount(
      SimulatorRendererView,
      { simulator },
      container.firstElementChild!,
      simulator.router,
    )
    simulator.router.replace('doc')
    disposers.push(() => {
      app.unmount()
      simulator.dispose()
      container.remove()
    })
    for (let i = 0; i < 5; i++) {
      await new Promise((resolve) => setTimeout(resolve, 0))
      await nextTick()
    }
    return { container, simulator }
  }

  it('wraps iframes in an element of the node', async () => {
    const { container, simulator } = await canvas()
    const wrapper = container.querySelector<HTMLElement>('.f')!
    expect(wrapper.tagName).toBe('SPAN')
    expect(wrapper.classList.contains('lc-frame')).toBe(true)
    expect(wrapper.style.width).toBe('50px')
    expect(wrapper.querySelector('iframe')?.getAttribute('src')).toBe(
      'about:blank',
    )
    expect(simulator.getClosestNodeInstance(wrapper as never)?.nodeId).toBe(
      'frame',
    )

    const html = container.querySelector<HTMLElement>('.h')!
    const inner = html.querySelector('iframe')!
    expect(inner.getAttribute('sandbox')).toBe('')
    expect(inner.getAttribute('srcdoc')).toBe('<b>x</b>')
    expect(simulator.getClosestNodeInstance(html as never)?.nodeId).toBe('html')
  })

  it('does not follow links in design mode', async () => {
    const { container, simulator } = await canvas()
    const link = container.querySelector('a')!
    expect(link.getAttribute('href')).toBe('#x')
    const click = (type = 'click') => {
      const event = new MouseEvent(type, { bubbles: true, cancelable: true })
      link.dispatchEvent(event)
      return event.defaultPrevented
    }
    expect(click()).toBe(true)
    expect(click('auxclick')).toBe(true)
    simulator.designMode = 'live' as never
    expect(click()).toBe(false)
  })
})
