import { afterEach, describe, expect, it } from 'vitest'
import * as Vue from 'vue'
import { nextTick } from 'vue'
import type { Slots, VueComponent } from '../../src'
import { accessLibrary, getAdapter } from '../../src'
import type { MountedRenderer } from '../helpers/mount-renderer'
import { h, mountRender, mountRenderer } from '../helpers/mount-renderer'

const isVue2 = Vue.version.startsWith('2.')

describe('native tag wrapper', () => {
  it('accepts lowercase tag names with digits and rejects invalid names', () => {
    expect(accessLibrary('h1')).toBeDefined()
    expect(accessLibrary('my-el2')).toBeDefined()
    expect(accessLibrary('1h')).toBeUndefined()
    expect(accessLibrary('-div')).toBeUndefined()
    expect(accessLibrary('Div')).toBeUndefined()
  })

  it('forwards attrs, listeners, default and named slots', async () => {
    let clicks = 0
    const Section = getAdapter().wrapTag('section') as VueComponent
    const { el, destroy } = await mountRender(() =>
      h(
        Section,
        { title: 't', onClick: () => (clicks += 1) },
        {
          default: () => [
            h(
              'span',
              { class: 'def' },
              { default: () => [getAdapter().text('body')] },
            ),
          ],
          header: () => [
            h(
              'span',
              { class: 'hdr' },
              { default: () => [getAdapter().text('hdr')] },
            ),
          ],
        },
      ),
    )
    expect(el.tagName).toBe('SECTION')
    expect(el.getAttribute('title')).toBe('t')
    expect(el.querySelector('.def')?.textContent).toBe('body')
    expect(el.querySelector('.hdr')?.textContent).toBe('hdr')
    el.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    expect(clicks).toBe(1)
    destroy()
  })
})

/**
 * A functional component such as Vant's button, on the running Vue version:
 * Vue 2 `functional: true` options, Vue 3 a plain function.
 */
const buttonAttrs = (props: Record<string, unknown>) => ({
  id: 'btn',
  'data-type': String(props.type),
  'data-size': String(props.size),
})
const FunctionalButton: VueComponent = isVue2
  ? {
      functional: true,
      props: { type: String, size: String },
      render(create: any, ctx: any) {
        return create('button', { attrs: buttonAttrs(ctx.props) }, ctx.children)
      },
    }
  : Object.assign(
      (props: Record<string, unknown>, { slots }: { slots: Slots }) =>
        h('button', buttonAttrs(props), {
          default: () => slots.default?.() ?? [],
        }),
      { props: ['type', 'size'] },
    )

describe('functional component wrapper', () => {
  let mounted: MountedRenderer | undefined

  afterEach(() => {
    mounted?.destroy()
    mounted = undefined
  })

  it('keeps props when only its slot content re-renders', async () => {
    mounted = await mountRenderer({
      schema: {
        componentName: 'Page',
        id: 'page',
        state: { text: 'before' },
        children: [
          {
            componentName: 'Btn',
            id: 'btn-node',
            props: {
              type: 'primary',
              size: 'large',
              children: { type: 'JSExpression', value: 'this.text' },
            },
          },
        ],
      },
      components: { Btn: getAdapter().wrapTag(FunctionalButton) },
    })
    const btn = () => mounted?.el.querySelector('#btn')
    expect(btn()?.getAttribute('data-type')).toBe('primary')
    expect(btn()?.textContent).toBe('before')

    const page = mounted.scope as unknown as { text: string }
    page.text = 'after'
    await nextTick()
    await nextTick()

    expect(btn()?.textContent).toBe('after')
    expect(btn()?.getAttribute('data-type')).toBe('primary')
    expect(btn()?.getAttribute('data-size')).toBe('large')
  })
})
