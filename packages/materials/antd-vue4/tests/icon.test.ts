import * as icons from '@ant-design/icons-vue'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import codegen from '../src/codegen.json'
import { AIcon } from '../src/icon'

const html = (props: Record<string, unknown>) =>
  renderToString(createSSRApp({ render: () => h(AIcon, props) }))

describe('AIcon', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('renders the icon of its type and forwards the other props', async () => {
    const markup = await html({
      type: 'SearchOutlined',
      class: 'mine',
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
    expect(await html({ type: 'SyncOutlined', spin: true })).toContain('-spin')
    expect(
      await html({ type: 'HeartTwoTone', twoToneColor: '#eb2f96' }),
    ).toContain('#eb2f96')
  })

  it('renders nothing for an unknown type, with a warning', async () => {
    const warn = vi.spyOn(console, 'warn').mockReturnValue()
    for (const type of [
      'Nope',
      'constructor',
      'default',
      'getTwoToneColor',
      'createFromIconfontCN',
    ]) {
      warn.mockClear()
      expect(await html({ type })).toBe('<!---->')
      expect(warn).toHaveBeenCalledTimes(1)
      expect(String(warn.mock.calls[0][0])).toContain(type)
    }
  })

  it('renders nothing without a type', async () => {
    const warn = vi.spyOn(console, 'warn').mockReturnValue()
    expect(await html({})).toBe('<!---->')
    expect(await html({ type: '' })).toBe('<!---->')
    expect(warn).not.toHaveBeenCalled()
  })

  it('declares every icon of the library, and no helper, for code generation', () => {
    const helpers = [
      'default',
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
      AIcon: {
        package: '@ant-design/icons-vue',
        exportProp: 'type',
        exportNames: names.sort(),
      },
    })
  })
})
