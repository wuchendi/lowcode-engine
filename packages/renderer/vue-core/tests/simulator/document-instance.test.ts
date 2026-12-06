import type { DocumentModel } from '@cdlab996/lowcode-designer'
import { afterEach, describe, expect, it, vi } from 'vitest'
import * as Vue from 'vue'
import { defineComponent, h, nextTick, ref } from 'vue'
import { getAdapter } from '../../src'
import type {
  ComponentInstance,
  DocumentInstance,
} from '../../src/simulator/interface'
import { createDocumentInstance } from '../../src/simulator/simulator'
import { getClosestNodeInstance } from '../../src/simulator/utils'
import type { MountedParent } from '../helpers/mount-renderer'
import {
  h as element,
  mountWithState,
  testComponent,
} from '../helpers/mount-renderer'
import { createStubDocument, createStubHost } from './stub-host'

const Item = defineComponent({
  name: 'Item',
  render: () => h('span', 'item'),
})

function setup() {
  const doc = createStubDocument({ id: 'doc', fileName: 'index' })
  const host = createStubHost({ documents: [doc], currentDocument: doc })
  const docInst = createDocumentInstance(
    doc as unknown as DocumentModel,
    { i18n: {}, appHelper: {} },
    host,
  )
  return { doc, host, docInst }
}

const loopSchema = (loop: number[]) => ({
  componentName: 'Page',
  id: 'page',
  children: [{ componentName: 'Item', id: 'item', loop }],
})

async function mountLoop(docInst: DocumentInstance) {
  const mounted = mountWithState(
    {
      schema: loopSchema([1, 2, 3]),
      designMode: 'design',
      onCompGetCtx: (schema: { id?: string }, inst: ComponentInstance | null) =>
        docInst.mountInstance(schema.id as string, inst),
    },
    { Item },
  )
  await nextTick()
  return mounted
}

const idOf = (inst: ComponentInstance) => getAdapter().instanceId(inst)

function lastItemRecords(host: ReturnType<typeof createStubHost>) {
  const calls = host.setInstance.mock.calls.filter(
    (call: unknown[]) => call[1] === 'item',
  )
  return calls[calls.length - 1]?.[2] as unknown[] | null
}

describe('createDocumentInstance', () => {
  let mounted: MountedParent<Record<string, unknown>> | undefined

  afterEach(() => {
    vi.restoreAllMocks()
    mounted?.destroy()
    mounted = undefined
  })

  it('keeps every instance of a looped node registered', async () => {
    const { host, docInst } = setup()
    mounted = await mountLoop(docInst)

    const instances = docInst.instancesMap.get('item') as ComponentInstance[]
    expect(instances).toHaveLength(3)
    expect(new Set(instances).size).toBe(3)
    for (const inst of instances) {
      expect(docInst.getComponentInstance(idOf(inst))).toBe(inst)
    }
    expect(lastItemRecords(host)).toHaveLength(3)
  })

  it('removes unmounted instances', async () => {
    const { host, docInst } = setup()
    mounted = await mountLoop(docInst)
    const [first, second, third] = docInst.instancesMap.get(
      'item',
    ) as ComponentInstance[]

    mounted.state.schema = loopSchema([1, 2])
    await nextTick()
    await nextTick()
    expect(docInst.instancesMap.get('item')).toEqual([first, second])
    expect(docInst.getComponentInstance(idOf(third))).toBeUndefined()
    expect(lastItemRecords(host)).toHaveLength(2)

    mounted.destroy()
    mounted = undefined
    expect(docInst.instancesMap.has('item')).toBe(false)
    expect(lastItemRecords(host)).toBeNull()
  })

  describe('a component that replaces its root itself', () => {
    const open = ref(false)
    // As Vant's image preview
    const Popup = testComponent({
      render: () => (open.value ? element('p', { id: 'popup' }) : null),
    })
    const tick = ref(0)
    const Child = testComponent({
      render: () => element('p', { id: 'child', title: String(tick.value) }),
    })
    // Its root is the one of its child
    const Outer = testComponent({
      render: ({ slots }) => slots.default?.()[0] ?? null,
    })
    const mount = async (docInst: DocumentInstance, child: object) => {
      mounted = mountWithState(
        {
          schema: { componentName: 'Page', id: 'page', children: [child] },
          designMode: 'design',
          onCompGetCtx: (
            schema: { id?: string },
            inst: ComponentInstance | null,
          ) => docInst.mountInstance(schema.id as string, inst),
        },
        { Popup, Outer, Child },
      )
      await nextTick()
    }
    const toggle = async () => {
      open.value = !open.value
      await nextTick()
      await nextTick()
    }
    const nodeAt = (selector: string) =>
      getClosestNodeInstance(
        mounted!.el().querySelector(selector) as Element,
        undefined,
      )?.nodeId

    it('is found by the new one', async () => {
      const { docInst } = setup()
      await mount(docInst, { componentName: 'Popup', id: 'popup' })
      for (let i = 0; i < 2; i++) {
        await toggle()
        expect(nodeAt('#popup')).toBe('popup')
        expect(docInst.instancesMap.get('popup')).toHaveLength(1)
        await toggle()
      }
    })

    it('leaves a root shared with another node to that node', async () => {
      const { docInst } = setup()
      await mount(docInst, {
        componentName: 'Outer',
        id: 'outer',
        children: [{ componentName: 'Child', id: 'child' }],
      })
      const owner = nodeAt('#child')
      tick.value++
      await nextTick()
      expect(mounted!.el().querySelector('#child')!.getAttribute('title')).toBe(
        '1',
      )
      expect(nodeAt('#child')).toBe(owner)
    })
  })

  // Vue 2 renders functional components without an instance (see wrapTag)
  if (!Vue.version.startsWith('2.')) {
    it('registers the instances of a functional component', async () => {
      const { host, docInst } = setup()
      // As ant-design-vue's TypographyLink
      const Link = ({ text }: { text?: string }) => element(Inner, { text })
      const Inner = testComponent({
        props: ['text'],
        render: ({ props }) =>
          element(
            props.text ? 'a' : 'i',
            { id: 'link' },
            {
              default: () => [element('b')],
            },
          ),
      })
      const schemaOf = (text: string, loop: number[]) => ({
        componentName: 'Page',
        id: 'page',
        children: [
          { componentName: 'Link', id: 'link', props: { text }, loop },
        ],
      })
      Object.assign(Link, { props: ['text'] })
      mounted = mountWithState(
        {
          schema: schemaOf('x', [1, 2]),
          designMode: 'design',
          onCompGetCtx: (
            schema: { id?: string },
            inst: ComponentInstance | null,
          ) => docInst.mountInstance(schema.id as string, inst),
        },
        { Link },
      )
      await nextTick()
      const instances = () => docInst.instancesMap.get('link')!
      const links = () => [...mounted!.el().querySelectorAll('#link')]
      expect(instances()).toHaveLength(2)
      expect(instances().map(getAdapter().domNodesOf)).toEqual(
        links().map((link) => [link]),
      )
      const found = getClosestNodeInstance(
        links()[1].querySelector('b')!,
        undefined,
      )
      expect(found?.nodeId).toBe('link')
      expect(docInst.getComponentInstance(found!.instance!.cid)).toBe(
        instances()[1],
      )
      expect(instances()[0].$parent?.$el).toBe(mounted.el())

      // Another root element
      mounted.state.schema = schemaOf('', [1, 2])
      await nextTick()
      await nextTick()
      expect(instances()).toHaveLength(2)
      expect(links()[0].tagName).toBe('I')
      expect(getClosestNodeInstance(links()[0], undefined)?.nodeId).toBe('link')

      mounted.state.schema = schemaOf('', [1])
      await nextTick()
      await nextTick()
      expect(instances()).toHaveLength(1)
      mounted.destroy()
      mounted = undefined
      expect(docInst.instancesMap.has('link')).toBe(false)
      expect(host.setInstance).toHaveBeenCalledWith('doc', 'link', null)
    })
  }

  // Vue 2 components have one root
  if (!Vue.version.startsWith('2.')) {
    it('finds a node by the elements of a component with a fragment root', async () => {
      const { docInst } = setup()
      // As ant-design-vue's Tree, whose root renders a slot
      const Tree = testComponent({
        render: ({ slots }) => [
          element('ul', { id: 'own' }),
          slots.default?.(),
        ],
      })
      mounted = mountWithState(
        {
          schema: {
            componentName: 'Page',
            id: 'page',
            children: [
              {
                componentName: 'Tree',
                id: 'tree',
                children: [{ componentName: 'Item', id: 'item' }],
              },
            ],
          },
          designMode: 'design',
          onCompGetCtx: (
            schema: { id?: string },
            inst: ComponentInstance | null,
          ) => docInst.mountInstance(schema.id as string, inst),
        },
        { Tree, Item },
      )
      await nextTick()
      const nodeAt = (selector: string) =>
        getClosestNodeInstance(
          mounted!.el().querySelector(selector) as Element,
          undefined,
        )?.nodeId
      expect(nodeAt('#own')).toBe('tree')
      expect(nodeAt('span')).toBe('item')
    })
  }

  it('rerender() refreshes the exported schema', () => {
    const { doc, docInst } = setup()
    void docInst.schema
    const before = doc.export.mock.calls.length
    // make sure the timestamp actually changes within the same millisecond
    vi.spyOn(Date, 'now').mockReturnValue(Date.now() + 1000)
    docInst.rerender()
    void docInst.schema
    expect(doc.export.mock.calls.length).toBeGreaterThan(before)
  })
})
