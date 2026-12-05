import { afterEach, describe, expect, it } from 'vitest'
import type { MountedRenderer } from '../helpers/mount-renderer'
import { mountRenderer } from '../helpers/mount-renderer'

const boxSchema = { componentName: 'div', id: 'box', children: [] }

function createContainerStub(locked: boolean) {
  return {
    isLocked: locked,
    parent: null,
    export: () => boxSchema,
    getProp: () => null,
    getPropValue: () => undefined,
    isContainer: () => true,
    onChildrenChange: () => () => {},
    onPropChange: () => () => {},
  }
}

describe('empty container placeholder', () => {
  let mounted: MountedRenderer | undefined

  afterEach(() => {
    mounted?.destroy()
    mounted = undefined
  })

  async function placeholderText(locale: string, locked = false) {
    const node = createContainerStub(locked)
    mounted = await mountRenderer({
      schema: { componentName: 'Page', id: 'page', children: [boxSchema] },
      components: { div: 'div' },
      designMode: 'design',
      locale,
      getNode: ((id: string) => (id === 'box' ? node : null)) as never,
    })
    return mounted.el.querySelector('.lc-container-placeholder')?.textContent
  }

  it('follows the en-US locale', async () => {
    expect(await placeholderText('en-US')).toBe(
      'Drag and drop components or templates here',
    )
  })

  it('follows the zh-CN locale', async () => {
    expect(await placeholderText('zh-CN')).toBe('拖拽组件或模板到这里')
  })

  it('shows the locked message in the current locale', async () => {
    expect(await placeholderText('en-US', true)).toBe(
      'Locked elements and child elements cannot be edited',
    )
  })
})
