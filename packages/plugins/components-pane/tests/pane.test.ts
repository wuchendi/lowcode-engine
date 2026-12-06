// @vitest-environment jsdom
import './dom-setup'
import { cleanup, fireEvent, render, waitFor } from '@testing-library/react'
import * as React from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { engineLocale, i18nAssets, plainAssets } from './fixtures'

vi.mock('@cdlab996/lowcode-engine', async () =>
  (await import('./fixtures')).engineMock(),
)

const { default: ComponentPane } = await import('../src/pane')

afterEach(cleanup)

function renderPane(assets: unknown) {
  const pluginContext = {
    material: { getAssets: () => assets, onChangeAssets: () => () => {} },
    canvas: {},
    project: {},
  }
  const view = render(
    React.createElement(ComponentPane, { pluginContext } as never),
  )
  const texts = (selector: string) =>
    [...view.container.querySelectorAll(selector)].map((e) => e.textContent)
  return {
    tabs: () => texts('.ant-tabs-tab'),
    categories: () => texts('.lowcode-component-category .ant-collapse-title'),
    snippets: () => texts('.snippet'),
    snippetTitles: () =>
      [...view.container.querySelectorAll('.snippet')].map((e) =>
        e.getAttribute('title'),
      ),
    input: () => view.container.querySelector('input')!,
    search: (keyword: string) =>
      fireEvent.change(view.container.querySelector('input')!, {
        target: { value: keyword },
      }),
    text: () => view.container.textContent,
  }
}

describe('ComponentPane texts', () => {
  it('shows i18n metas in English under en-US', () => {
    engineLocale.current = 'en-US'
    const pane = renderPane(i18nAssets())
    expect(pane.tabs()).toEqual(['Featured', 'Atomic'])
    expect(pane.categories()).toEqual(['General', 'Form'])
    expect(pane.snippets()).toEqual(['Primary button', 'Button', 'Input box'])
    expect(pane.snippetTitles()).toEqual([
      'Primary button',
      'Button',
      'Input box',
    ])
    expect(pane.input().placeholder).toBe('Search components')
  })

  it('shows i18n metas in Chinese under zh-CN', () => {
    engineLocale.current = 'zh-CN'
    const pane = renderPane(i18nAssets())
    expect(pane.tabs()).toEqual(['精选组件', '原子组件'])
    expect(pane.categories()).toEqual(['通用', '表单'])
    expect(pane.snippets()).toEqual(['主按钮', '按钮', '输入框'])
    expect(pane.input().placeholder).toBe('搜索组件')
  })

  it('shows plain-string metas as is', () => {
    engineLocale.current = 'zh-CN'
    const pane = renderPane(plainAssets())
    expect(pane.tabs()).toEqual(['Featured', 'Atomic'])
    expect(pane.categories()).toEqual(['General', 'Form'])
    expect(pane.snippets()).toEqual(['Primary button', 'Button', 'Input box'])
  })

  it('shows the empty state in the current language', () => {
    engineLocale.current = 'en-US'
    expect(renderPane({ components: [] }).text()).toContain(
      'No components, please add materials',
    )
    cleanup()
    engineLocale.current = 'zh-CN'
    expect(renderPane({ components: [] }).text()).toContain(
      '暂无组件，请在物料站点添加',
    )
  })
})

describe('ComponentPane search', () => {
  it('matches English texts under en-US, case-insensitive', async () => {
    engineLocale.current = 'en-US'
    const pane = renderPane(i18nAssets())
    pane.search('BUTTON')
    await waitFor(() =>
      expect(pane.snippets()).toEqual(['Primary button', 'Button']),
    )
    pane.search('box')
    await waitFor(() => {
      expect(pane.snippets()).toEqual(['Input box'])
      expect(pane.categories()).toEqual(['Form'])
    })
  })

  it('matches Chinese texts under zh-CN', async () => {
    engineLocale.current = 'zh-CN'
    const pane = renderPane(i18nAssets())
    pane.search('按钮')
    await waitFor(() => expect(pane.snippets()).toEqual(['主按钮', '按钮']))
    pane.search('主按钮')
    await waitFor(() => {
      expect(pane.snippets()).toEqual(['主按钮'])
      expect(pane.categories()).toEqual(['通用'])
    })
  })

  it('matches plain-string metas', async () => {
    engineLocale.current = 'zh-CN'
    const pane = renderPane(plainAssets())
    pane.search('input')
    await waitFor(() => {
      expect(pane.snippets()).toEqual(['Input box'])
      expect(pane.categories()).toEqual(['Form'])
    })
  })
})
