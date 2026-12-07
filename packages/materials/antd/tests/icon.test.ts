import * as icons from '@ant-design/icons'
import { createElement } from 'react'
// @ts-expect-error: the package has no @types/react-dom
import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, describe, expect, it, vi } from 'vitest'
import codegen from '../src/codegen.json'
import { Icon } from '../src/icon'

const html = (props: Record<string, unknown>) =>
  renderToStaticMarkup(createElement(Icon, props))

describe('Icon', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('renders the icon of its type and forwards the other props', () => {
    const markup = html({
      type: 'SearchOutlined',
      className: 'mine',
      style: { color: 'red' },
      rotate: 90,
      title: 'find',
    })
    expect(markup).toContain('anticon-search mine')
    expect(markup).toContain('color:red')
    expect(markup).toContain('rotate(90deg)')
    expect(markup).toContain('title="find"')
    expect(markup).toContain('<svg')
    expect(markup).not.toContain('type=')
    expect(html({ type: 'SyncOutlined', spin: true })).toContain('-spin')
    expect(html({ type: 'HeartTwoTone', twoToneColor: '#eb2f96' })).toContain(
      '#eb2f96',
    )
  })

  it('renders nothing for an unknown type, with a warning', () => {
    const warn = vi.spyOn(console, 'warn').mockReturnValue()
    for (const type of [
      'Nope',
      'constructor',
      'default',
      'IconProvider',
      'getTwoToneColor',
      'createFromIconfontCN',
    ]) {
      warn.mockClear()
      expect(html({ type })).toBe('')
      expect(warn).toHaveBeenCalledTimes(1)
      expect(String(warn.mock.calls[0][0])).toContain(type)
    }
  })

  it('renders nothing without a type', () => {
    const warn = vi.spyOn(console, 'warn').mockReturnValue()
    expect(html({})).toBe('')
    expect(html({ type: '' })).toBe('')
    expect(warn).not.toHaveBeenCalled()
  })

  it('declares every icon of the library, and no helper, for code generation', () => {
    const helpers = [
      'default',
      'IconProvider',
      'createFromIconfontCN',
      'getTwoToneColor',
      'setTwoToneColor',
    ]
    const names = Object.keys(icons).filter(
      // Node's view of a CommonJS module
      (name) =>
        !helpers.includes(name) && !/^(__esModule|module\.exports)$/.test(name),
    )
    expect(codegen).toEqual({
      Icon: {
        package: '@ant-design/icons',
        exportProp: 'type',
        exportNames: names.sort(),
      },
    })
  })
})
