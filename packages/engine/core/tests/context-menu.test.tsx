// @vitest-environment jsdom
import { IPublicEnumContextMenuType } from '@cdlab996/lowcode-types'
import { act, fireEvent, render } from '@testing-library/react'
import { globalLocale } from '../src/intl'
import {
  ContextMenu,
  openContextMenu,
  parseContextMenuAsItems,
} from '../src/widgets/context-menu'

vi.stubGlobal(
  'ResizeObserver',
  class {
    observe() {}
    unobserve() {}
    disconnect() {}
  },
)

beforeAll(() => globalLocale.setLocale('en-US'))

function nodeTreeTexts(titles: unknown[]) {
  let parent: any = null
  const nodes = titles.map((title, i) => {
    parent = { id: `n${i}`, zLevel: i, title, parent, select: vi.fn() }
    return parent
  })
  const [item] = parseContextMenuAsItems(
    [{ type: IPublicEnumContextMenuType.NODE_TREE } as any],
    { nodes: [nodes[nodes.length - 1]] },
  ) as any[]
  const { container } = render(<>{item.label}</>)
  return [...container.querySelectorAll('.engine-context-menu-title')].map(
    (el) => el.textContent,
  )
}

describe('context menu node tree', () => {
  it('shows the node titles in the locale of the designer', () => {
    expect(
      nodeTreeTexts([
        { type: 'i18n', 'zh-CN': '页面', 'en-US': 'Page' },
        { type: 'i18n', 'zh-CN': '仅中文' },
      ]),
    ).toEqual(['Page', '仅中文'])
  })

  it('keeps plain-string titles', () => {
    expect(nodeTreeTexts(['Page', 'Mine'])).toEqual(['Page', 'Mine'])
  })
})

describe('a menu of a plugin', () => {
  const menu = () => document.querySelector('.engine-context-menu')

  it('opens on a right click and runs the action of an item', async () => {
    const action = vi.fn()
    const { getByText } = render(
      <ContextMenu
        menus={[{ name: 'rename', title: 'Rename', action, help: 'Its name' }]}
      >
        <span>Target</span>
      </ContextMenu>,
    )
    await act(async () => {
      fireEvent.contextMenu(getByText('Target'))
    })
    expect(menu()!.textContent).toBe('Rename')
    expect(menu()!.querySelector('.lc-help-tip')).toBeTruthy()
    await act(async () => {
      fireEvent.click(getByText('Rename'))
    })
    expect(action).toHaveBeenCalledTimes(1)
    expect(menu()).toBeNull()
  })

  it('opens for an event, and not without items', async () => {
    const open = (menus: { name: string; title: string }[]) =>
      openContextMenu(menus, new MouseEvent('contextmenu'))
    expect(open([])).toBeUndefined()
    let close: (() => void) | undefined
    await act(async () => {
      close = open([{ name: 'a', title: 'A' }])
    })
    expect(menu()).toBeTruthy()
    act(() => close!())
    expect(menu()).toBeNull()
  })
})
