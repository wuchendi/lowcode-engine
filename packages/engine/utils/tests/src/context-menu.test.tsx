// @vitest-environment jsdom
import { IPublicEnumContextMenuType } from '@cdlab996/lowcode-types'
import { render } from '@testing-library/react'
import { parseContextMenuAsItems } from '../../src/context-menu'

/** The designer's `intl`: the text of the current locale (en-US here). */
const intl = vi.fn((data: any) =>
  data?.type === 'i18n' ? (data['en-US'] ?? data['zh-CN']) : data,
)

function nodeTreeTexts(titles: unknown[]) {
  let parent: any = null
  const nodes = titles.map((title, i) => {
    parent = { id: `n${i}`, zLevel: i, title, parent, select: vi.fn() }
    return parent
  })
  const [item] = parseContextMenuAsItems(
    [{ type: IPublicEnumContextMenuType.NODE_TREE } as any],
    {
      nodes: [nodes[nodes.length - 1]],
      pluginContext: { common: { utils: { intl } } } as any,
    },
  ) as any[]
  const { container } = render(<>{item.label}</>)
  return [...container.querySelectorAll('.engine-context-menu-title')].map(
    (el) => el.textContent,
  )
}

describe('context menu node tree', () => {
  it('shows the node titles through the designer intl', () => {
    expect(
      nodeTreeTexts([
        { type: 'i18n', 'zh-CN': '页面', 'en-US': 'Page' },
        { type: 'i18n', 'zh-CN': '仅中文' },
      ]),
    ).toEqual(['Page', '仅中文'])
    expect(intl).toHaveBeenCalledWith({
      type: 'i18n',
      'zh-CN': '页面',
      'en-US': 'Page',
    })
  })

  it('keeps plain-string titles', () => {
    expect(nodeTreeTexts(['Page', 'Mine'])).toEqual(['Page', 'Mine'])
  })
})
