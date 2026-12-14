import { afterEach, describe, expect, it } from 'vitest'
import type { MountedRenderer } from './mount-renderer'
import { mountRenderer, testDesign } from './mount-renderer'

const schema = {
  componentName: 'Page',
  id: 'page',
  children: [
    {
      componentName: 'div',
      id: 'div',
      children: 'hello renderer',
    },
  ],
}

describe('mountRenderer', () => {
  let mounted: MountedRenderer | undefined

  afterEach(() => {
    mounted?.destroy()
    mounted = undefined
  })

  it('renders static text without a canvas', async () => {
    mounted = await mountRenderer({ schema, components: { div: 'div' } })
    expect(mounted.el.textContent).toContain('hello renderer')
    expect(mounted.html()).toContain('<div')
  })

  it('renders static text on a canvas', async () => {
    mounted = await mountRenderer({
      schema,
      components: { div: 'div' },
      design: testDesign({}),
    })
    expect(mounted.el.textContent).toContain('hello renderer')
  })
})
