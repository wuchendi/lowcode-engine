import { createApp } from '@cdlab996/lowcode-renderer-core'
import { afterEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import { appAdapter } from '../../src'

const expr = (value: string) => ({ type: 'JSExpression', value })

/** A project: two pages, a low-code component, messages in two locales. */
const project = {
  version: '1.0.0',
  componentsMap: [{ componentName: 'Page' }, { componentName: 'h1' }],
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
      meta: { props: ['label'] },
      children: [{ componentName: 'em', children: expr('this.props.label') }],
    },
  ],
  constants: { SIZE: 3 },
  i18n: { 'zh-CN': { title: '标题' }, 'en-US': { title: 'Title' } },
}

describe('createApp on Vue', () => {
  let app: ReturnType<typeof createApp> | undefined
  afterEach(() => {
    app?.unmount()
    app = undefined
  })

  it('renders a page with its low-code components, its page and locale switched', async () => {
    const container = document.createElement('div')
    const el = container.appendChild(document.createElement('div'))
    document.body.appendChild(container)
    app = createApp(appAdapter, { schema: project as never })
    await app.mount(el)
    await nextTick()
    expect(container.querySelector('h1')?.textContent).toBe('标题')
    expect(container.querySelector('em')?.textContent).toBe('6')

    app.setLocale('en-US')
    await nextTick()
    expect(container.querySelector('h1')?.textContent).toBe('Title')

    app.setPage('list')
    await nextTick()
    expect(container.querySelector('p')?.textContent).toBe('list')
    expect(container.querySelector('h1')).toBeNull()
    container.remove()
  })
})
