import { buildComponents } from '@cdlab996/lowcode-utils'
import { render } from '@testing-library/react'
import { createElement, forwardRef } from 'react'
import '../utils/react-env-init'
import rendererFactory from '../../../src/core/renderer/renderer'

const Renderer = rendererFactory()

const show = (children: object[], props: object = {}) =>
  render(
    <Renderer
      schema={{ componentName: 'Page', props: {}, children } as any}
      {...(props as any)}
    />,
  ).container

const attributes = (el: Element) =>
  Object.fromEntries([...el.attributes].map((a) => [a.name, a.value]))

const ALLOW = 'allow-scripts allow-same-origin'
const HOSTILE: Record<string, unknown> = {
  sandbox: ALLOW,
  Sandbox: ALLOW,
  SANDBOX: ALLOW,
  src: 'https://evil.test/',
  SRC: 'https://evil.test/',
  srcdoc: 'evil',
  srcDoc: 'evil',
  SRCDOC: 'evil',
  innerHTML: 'evil',
  dangerouslySetInnerHTML: { __html: 'evil' },
  'v-html': 'evil',
  attrs: { sandbox: ALLOW, srcdoc: 'evil' },
  domProps: { srcdoc: 'evil' },
  onLoad: 'globalThis.evil = 1',
  children: 'evil',
}

const TAGS = 'div span h1 h2 h3 h4 h5 h6 p a video audio iframe'.split(' ')

describe('native elements', () => {
  for (const designMode of ['', 'design']) {
    it(`renders without a components map entry (${designMode || 'live'})`, () => {
      const error = vi.spyOn(console, 'error')
      const container = show(
        [
          ...TAGS.map((tag) => ({
            componentName: tag,
            id: `${designMode}-${tag}`,
            props: { title: tag, className: 'x' },
          })),
          {
            componentName: 'img',
            id: `${designMode}-img`,
            props: { alt: 'i', children: 'no' },
            children: ['no'],
          },
        ],
        { designMode },
      )
      for (const tag of TAGS) {
        expect(attributes(container.querySelector(`${tag}.x`)!)).toEqual({
          class: 'x',
          title: tag,
        })
      }
      expect(attributes(container.querySelector('img')!)).toEqual({ alt: 'i' })
      expect(error).not.toHaveBeenCalled()
      error.mockRestore()
    })
  }

  it('replaces the tag wrappers of the engine, not other components', () => {
    const components = {
      ...buildComponents({}, { img: undefined } as never, () => null),
      div: forwardRef((props: any) => createElement('u', props)),
      info: () => <b>low-code</b>,
    }
    const container = show(
      [
        { componentName: 'img', id: 'w-img', props: { alt: 'i' } },
        { componentName: 'div', id: 'w-div', props: { title: 'd' } },
        { componentName: 'info', id: 'w-info' },
      ],
      { components },
    )
    expect(attributes(container.querySelector('img')!)).toEqual({ alt: 'i' })
    expect(container.querySelector('[title=d]')!.tagName).toBe('DIV')
    expect(container.querySelector('b')!.textContent).toBe('low-code')
  })

  it('gives the element as the ref', () => {
    const refs: Record<string, unknown> = {}
    const container = show(
      [
        { componentName: 'p', id: 'r-p' },
        { componentName: 'HtmlContent', id: 'r-h', props: { html: 'x' } },
      ],
      { onCompGetRef: (schema: any, ref: unknown) => (refs[schema.id] = ref) },
    )
    expect(refs['r-p']).toBe(container.querySelector('p'))
    expect(refs['r-h']).toBe(container.querySelector('iframe'))
  })
})

describe('HtmlContent', () => {
  for (const components of [
    {},
    buildComponents(
      {},
      {
        HtmlContent: { devMode: 'lowCode', componentName: 'HtmlContent' },
      } as never,
      () => null,
    ),
  ]) {
    it('renders a sandboxed iframe', () => {
      const container = show(
        [
          {
            componentName: 'HtmlContent',
            id: 'h',
            props: { html: '<b>x</b>', className: 'c', style: { width: 10 } },
          },
        ],
        { components },
      )
      expect(attributes(container.querySelector('iframe')!)).toEqual({
        sandbox: '',
        srcdoc: '<b>x</b>',
        class: 'c',
        style: 'width: 10px;',
      })
    })
  }

  for (const [name, value] of Object.entries(HOSTILE)) {
    it(`ignores the prop ${name}`, () => {
      for (const designMode of ['', 'design']) {
        const container = show(
          [
            {
              componentName: 'HtmlContent',
              id: `${designMode}${name}`,
              props: { html: 'safe', [name]: value },
            },
          ],
          { designMode },
        )
        const frame = container.querySelector('iframe')!
        expect(attributes(frame)).toEqual({ sandbox: '', srcdoc: 'safe' })
        expect(frame.innerHTML).toBe('')
      }
    })
  }
})
