// @vitest-environment jsdom
import { render } from '@testing-library/react'
import { createIcon } from '../../src/create-icon'

const html = (node: unknown) =>
  render(<>{node as React.ReactNode}</>).container.innerHTML

describe('createIcon', () => {
  test('draws a named icon with the engine icon font', () => {
    expect(html(createIcon('zujianku'))).toBe(
      '<i class="lc-icon lc-icon-zujianku" aria-hidden="true"></i>',
    )
  })

  test('applies the size and class name of an icon config', () => {
    expect(
      html(createIcon({ type: 'close', size: 'small', className: 'mine' })),
    ).toBe(
      '<i class="lc-icon lc-icon-close mine" style="font-size: 16px;" aria-hidden="true"></i>',
    )
    expect(html(createIcon('set', { size: 20 }))).toBe(
      '<i class="lc-icon lc-icon-set" style="font-size: 20px;" aria-hidden="true"></i>',
    )
  })

  test('keeps urls, elements and components', () => {
    expect(html(createIcon('https://a.com/x.png'))).toContain(
      '<img src="https://a.com/x.png"',
    )
    expect(html(createIcon(<b>x</b>))).toBe('<b>x</b>')
    expect(html(createIcon(() => <s>y</s>))).toBe('<s>y</s>')
    expect(createIcon(null)).toBeNull()
  })

  test('sizes element and component icons by font size, the own style first', () => {
    expect(html(createIcon(<b>x</b>, { size: 20 }))).toBe(
      '<b style="font-size: 20px;">x</b>',
    )
    expect(
      html(createIcon(<b style={{ fontSize: 16 }}>x</b>, { size: 'medium' })),
    ).toBe('<b style="font-size: 16px;">x</b>')
    const Icon = (props: { style?: object }) => <s style={props.style}>y</s>
    expect(html(createIcon(Icon, { size: 'small' }))).toBe(
      '<s style="font-size: 16px;">y</s>',
    )
  })
})
