import { afterEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import { buildComponents, getAdapter, Renderer } from '../../src'
import type { MountedRenderer } from '../helpers/mount-renderer'
import { mountRenderer } from '../helpers/mount-renderer'

const ALLOW = 'allow-scripts allow-same-origin'
const HOSTILE: Record<string, unknown> = {
  sandbox: ALLOW,
  Sandbox: ALLOW,
  '.sandbox': ALLOW,
  '^sandbox': ALLOW,
  src: 'https://evil.test/',
  SRC: 'https://evil.test/',
  srcdoc: 'evil',
  srcDoc: 'evil',
  SRCDOC: 'evil',
  '.srcdoc': 'evil',
  innerHTML: 'evil',
  dangerouslySetInnerHTML: { __html: 'evil' },
  'v-html': 'evil',
  attrs: { sandbox: ALLOW, srcdoc: 'evil', src: 'https://evil.test/' },
  domProps: { srcdoc: 'evil', innerHTML: 'evil', src: 'https://evil.test/' },
  onLoad: 'globalThis.evil = 1',
}

const page = (...children: object[]) => ({
  componentName: 'Page',
  id: 'page',
  state: { html: 'first' },
  children,
})

let mounted: MountedRenderer | undefined
afterEach(() => {
  mounted?.destroy()
  mounted = undefined
})

describe('HtmlContent', () => {
  it('renders a sandboxed iframe without a components map entry', async () => {
    mounted = await mountRenderer({
      schema: page({
        componentName: 'HtmlContent',
        id: 'h',
        props: {
          html: { type: 'JSExpression', value: 'this.state.html' },
          className: 'c',
          style: { width: '10px' },
        },
      }),
    })
    const frame = mounted.el.querySelector('iframe')!
    expect(frame.getAttribute('sandbox')).toBe('')
    expect(frame.getAttribute('srcdoc')).toBe('first')
    expect(frame.className).toBe('c')
    expect(frame.style.width).toBe('10px')
    mounted.scope.state.html = 'second'
    await nextTick()
    await nextTick()
    expect(frame.getAttribute('srcdoc')).toBe('second')
  })

  for (const [name, value] of Object.entries(HOSTILE)) {
    it(`ignores the prop ${name}`, async () => {
      mounted = await mountRenderer({
        schema: page({
          componentName: 'HtmlContent',
          id: 'h',
          props: { html: '<b>safe</b>', [name]: value },
          children: 'evil',
        }),
      })
      const frame = mounted.el.querySelector('iframe')!
      expect(
        Object.fromEntries([...frame.attributes].map((a) => [a.name, a.value])),
      ).toEqual({ sandbox: '', srcdoc: '<b>safe</b>' })
      expect(frame.innerHTML).toBe('')
    })
  }

  it('survives a components map entry without a package', async () => {
    const container = document.createElement('div')
    container.appendChild(document.createElement('div'))
    document.body.appendChild(container)
    const app = getAdapter().mount(
      Renderer,
      {
        schema: page({ componentName: 'HtmlContent', props: { html: 'x' } }),
        app: { locale: () => 'zh-CN' },
        components: buildComponents({}, {
          HtmlContent: { devMode: 'lowCode', componentName: 'HtmlContent' },
        } as never),
      },
      container.firstElementChild!,
    )
    await nextTick()
    expect(container.querySelector('iframe')?.getAttribute('srcdoc')).toBe('x')
    app.unmount()
    container.remove()
  })
})

it('renders native tags missing from the components map', async () => {
  mounted = await mountRenderer({
    schema: page(
      { componentName: 'h1', id: 't', props: { children: 'Title' } },
      { componentName: 'img', id: 'i', props: { src: '/i.png', alt: 'x' } },
      { componentName: 'Missing', id: 'm' },
    ),
  })
  expect(mounted.el.querySelector('h1')?.textContent).toBe('Title')
  expect(mounted.el.querySelector('img')?.getAttribute('alt')).toBe('x')
  expect(mounted.el.textContent).toContain('component not found: Missing')
})
