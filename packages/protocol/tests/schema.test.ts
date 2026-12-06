import { describe, expect, it } from 'vitest'
import { fileClassNameOf, htmlContentProps } from '../src'

describe('htmlContentProps', () => {
  it('keeps presentation attributes and handlers only', () => {
    const handler = { type: 'JSFunction', value: 'function () {}' }
    const kept = {
      class: 'a',
      style: { color: 'red' },
      id: 'i',
      title: 't',
      'data-x': '1',
      'aria-label': 'l',
      onLoad: handler,
    }
    expect(
      htmlContentProps({
        ...kept,
        html: 'h',
        sandbox: 's',
        SANDBOX: 's',
        src: 's',
        srcDoc: 's',
        srcdoc: 's',
        '.srcdoc': 's',
        '^srcdoc': 's',
        innerHTML: 's',
        dangerouslySetInnerHTML: { __html: 's' },
        'v-html': 's',
        'v-bind': {},
        attrs: {},
        domProps: {},
        onClick: 'alert(1)',
      }),
    ).toEqual(kept)
  })
})

describe('fileClassNameOf', () => {
  it('is the kebab-case class name of a root file name', () => {
    expect(fileClassNameOf(undefined)).toBe(undefined)
    expect(fileClassNameOf('')).toBe(undefined)
    expect(fileClassNameOf('FileName')).toBe('lce-file-name')
    expect(fileClassNameOf('Page1_abc')).toBe('lce-page1_abc')
    expect(fileClassNameOf('home')).toBe('lce-home')
  })
})
