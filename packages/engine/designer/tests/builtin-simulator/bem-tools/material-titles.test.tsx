import '../../fixtures/window'
import { createServices, globalLocale } from '@cdlab996/lowcode-engine-core'
import { nextTick } from '@cdlab996/lowcode-shared'
import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'
import { act, render } from '@testing-library/react'
import { shellModelFactory } from '../../../../engine/src/modules/shell-model-factory'
import {
  BorderContainerInstance,
  getTitle,
} from '../../../src/builtin-simulator/bem-tools/border-container'
import { BorderDetectingInstance } from '../../../src/builtin-simulator/bem-tools/border-detecting'
import InstanceNodeSelector from '../../../src/builtin-simulator/node-selector'
import { Designer } from '../../../src/designer/designer'
import DragGhost from '../../../src/designer/drag-ghost'
import type { INode } from '../../../src/document'

const metas: IPublicTypeComponentMetadata[] = [
  { componentName: 'Page', configure: { component: { isContainer: true } } },
  {
    componentName: 'I18nButton',
    title: { type: 'i18n', 'zh-CN': '按钮', 'en-US': 'Button' },
  },
  { componentName: 'ZhButton', title: { type: 'i18n', 'zh-CN': '仅中文' } },
  {
    componentName: 'TitleConfigButton',
    title: { label: { type: 'i18n', 'zh-CN': '配置', 'en-US': 'Config' } },
  },
]

let designer: Designer
let nodes: Record<string, INode>
let previousLocale: string

beforeAll(() => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true
})

beforeEach(() => {
  previousLocale = globalLocale.getLocale()
  const services = createServices()
  designer = new Designer({ services, shellModelFactory })
  designer.buildComponentMetasMap(metas)
  const doc = designer.project.createDocument({
    componentName: 'Page',
    id: 'page',
    props: {},
    children: [
      { componentName: 'I18nButton', id: 'i18n', props: {} },
      { componentName: 'ZhButton', id: 'zh', props: {} },
      { componentName: 'TitleConfigButton', id: 'config', props: {} },
      // a schema title is a plain string
      { componentName: 'I18nButton', id: 'named', props: {}, title: 'Mine' },
    ],
  } as any)
  doc.open()
  nodes = Object.fromEntries(
    ['i18n', 'zh', 'config', 'named'].map((id) => [id, doc.getNode(id)!]),
  )
})

afterEach(() => {
  globalLocale.setLocale(previousLocale)
  designer.dispose()
})

const cases: [string, string, string][] = [
  ['en-US', 'i18n', 'Button'],
  ['zh-CN', 'i18n', '按钮'],
  ['en-US', 'zh', '仅中文'],
  ['en-US', 'config', 'Config'],
  ['zh-CN', 'config', '配置'],
  ['en-US', 'named', 'Mine'],
  ['zh-CN', 'named', 'Mine'],
]

const rect = { width: 10, height: 10, left: 0, top: 0 } as DOMRect

describe('canvas titles of materials', () => {
  it.each(cases)(
    'border detecting in %s shows %s as %s',
    (locale, id, text) => {
      globalLocale.setLocale(locale)
      const { container } = render(
        <BorderDetectingInstance
          title={nodes[id].title}
          rect={rect}
          scale={1}
          scrollX={0}
          scrollY={0}
        />,
      )
      expect(container.querySelector('.lc-borders-title')!.textContent).toBe(
        text,
      )
    },
  )

  it.each(cases)('node selector in %s shows %s as %s', (locale, id, text) => {
    globalLocale.setLocale(locale)
    const { container } = render(<InstanceNodeSelector node={nodes[id]} />)
    expect(
      container.querySelector('.instance-node-selector-node-title')!
        .textContent,
    ).toBe(text)
  })

  it.each([
    ['en-US', 'I18nButton', 'Button'],
    ['zh-CN', 'I18nButton', '按钮'],
    ['en-US', 'ZhButton', '仅中文'],
  ])('drop hint in %s names %s with %s', (locale, componentName, text) => {
    globalLocale.setLocale(locale)
    const title = getTitle(designer.getComponentMeta(componentName).title)
    expect(title).toContain(text)
    const { container } = render(
      <BorderContainerInstance
        title={title}
        rect={rect}
        scale={1}
        scrollX={0}
        scrollY={0}
      />,
    )
    expect(container.querySelector('.lc-borders-title')!.textContent).toBe(
      title,
    )
  })

  it('keeps a plain-string drop hint title', () => {
    expect(getTitle('Plain')).toBe('Plain')
  })
})

describe('drag ghost titles', () => {
  async function ghostTexts(locale: string, dragObject: unknown) {
    globalLocale.setLocale(locale)
    const { container } = render(<DragGhost designer={designer} />)
    await act(async () => {
      designer.dragon.emitter.emit('dragstart', {
        originalEvent: { type: 'mousedown' },
        dragObject,
        globalX: 0,
        globalY: 0,
      })
      await nextTick()
    })
    return [...container.querySelectorAll('.lc-ghost')].map(
      (el) => el.textContent,
    )
  }

  it.each(cases)(
    'dragging nodes in %s shows %s as %s',
    async (locale, id, text) => {
      expect(
        await ghostTexts(locale, { type: 'node', nodes: [nodes[id]] }),
      ).toEqual([text])
    },
  )

  it.each([
    ['en-US', ['Button', '仅中文', 'Config']],
    ['zh-CN', ['按钮', '仅中文', '配置']],
  ])(
    'dragging node data in %s shows the meta titles',
    async (locale, texts) => {
      const data = ['I18nButton', 'ZhButton', 'TitleConfigButton'].map(
        (componentName) => ({ componentName }),
      )
      expect(await ghostTexts(locale, { type: 'nodedata', data })).toEqual(
        texts,
      )
    },
  )
})

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean
}
