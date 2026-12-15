import { createApp } from '@cdlab996/lowcode-renderer-core'
import { act } from 'react'
import { afterEach, describe, expect, it } from 'vitest'
import { appAdapter } from '../../src'

;(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true

const expr = (value: string) => ({ type: 'JSExpression', value })

/** A project: two pages, a low-code component, messages in two locales. */
const project = {
  version: '1.0.0',
  componentsMap: [{ componentName: 'Page' }],
  componentsTree: [
    {
      componentName: 'Page',
      fileName: 'home',
      state: { n: 2 },
      children: [
        { componentName: 'h1', children: { type: 'i18n', key: 'title' } },
        {
          componentName: 'Card',
          props: { label: expr('this.state.n * this.constants.SIZE') },
        },
      ],
    },
    {
      componentName: 'Page',
      fileName: 'list',
      children: [{ componentName: 'p', children: 'list' }],
    },
    {
      componentName: 'Component',
      fileName: 'Card',
      children: [{ componentName: 'em', children: expr('this.props.label') }],
    },
  ],
  constants: { SIZE: 3 },
  i18n: { 'zh-CN': { title: '标题' }, 'en-US': { title: 'Title' } },
}

describe('createApp on React', () => {
  const el = document.createElement('div')
  let app: ReturnType<typeof createApp> | undefined
  afterEach(() => {
    act(() => app?.unmount())
    app = undefined
  })

  it('renders a page with its low-code components, its page and locale switched', async () => {
    app = createApp(appAdapter, { schema: project as never })
    await act(() => app!.mount(el))
    expect(el.querySelector('h1')?.textContent).toBe('标题')
    expect(el.querySelector('em')?.textContent).toBe('6')

    act(() => app!.setLocale('en-US'))
    expect(el.querySelector('h1')?.textContent).toBe('Title')

    act(() => app!.setPage('list'))
    expect(el.textContent).toBe('list')

    act(() => app!.unmount())
    expect(el.innerHTML).toBe('')
  })
})
