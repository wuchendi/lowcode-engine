import type { INode } from '@cdlab996/lowcode-designer'
import { Designer, DesignerToken } from '@cdlab996/lowcode-designer'
import { createServices, globalLocale } from '@cdlab996/lowcode-engine-core'
import type { Container } from '@cdlab996/lowcode-shared'
import type {
  IPublicTypeComponentMetadata,
  IShellModelFactory,
} from '@cdlab996/lowcode-types'
import { act, fireEvent, render } from '@testing-library/react'
import { Field } from '../../src/components/field'
import { SettingsPrimaryPane } from '../../src/components/settings/settings-primary-pane'
import { SkeletonContext } from '../../src/context'
import { Skeleton, SkeletonToken } from '../../src/skeleton'

const i18n = (zh: string, en: string) => ({
  type: 'i18n' as const,
  'zh-CN': zh,
  'en-US': en,
})

const shellModelFactory = {
  createNode: (node: unknown) => node,
  createSettingField: (field: unknown) => field,
} as unknown as IShellModelFactory

const metas: IPublicTypeComponentMetadata[] = [
  { componentName: 'Page', configure: { component: { isContainer: true } } },
  {
    componentName: 'I18nButton',
    title: i18n('按钮', 'Button'),
    configure: {
      props: [
        {
          name: 'text',
          title: {
            label: i18n('文本', 'Text'),
            tip: i18n('按钮文字', 'Label'),
          },
          setter: 'StringSetter',
        },
        {
          type: 'group',
          name: 'advanced',
          title: i18n('高级', 'Advanced'),
          display: 'block',
          items: [{ name: 'size', title: i18n('尺寸', 'Size'), setter: 'X' }],
        },
      ],
    },
  } as IPublicTypeComponentMetadata,
  {
    componentName: 'PlainButton',
    title: 'Plain button',
    configure: {
      props: [
        {
          name: 'text',
          title: { label: 'Plain text', tip: 'Plain tip' },
          setter: 'StringSetter',
        },
        {
          type: 'group',
          name: 'advanced',
          title: 'Plain group',
          display: 'block',
          items: [{ name: 'size', title: 'Plain size', setter: 'X' }],
        },
      ],
    },
  } as IPublicTypeComponentMetadata,
  {
    componentName: 'I18nTabs',
    title: i18n('标签组件', 'Tabbed'),
    configure: {
      props: [
        {
          type: 'group',
          name: 'basic',
          title: i18n('基础', 'Basic'),
          items: [{ name: 'a', title: i18n('甲', 'A'), setter: 'X' }],
        },
        {
          type: 'group',
          name: 'style',
          title: 'Plain tab',
          items: [{ name: 'b', title: 'B', setter: 'X' }],
        },
      ],
    },
  } as IPublicTypeComponentMetadata,
]

let services: Container
let designer: Designer
let previousLocale: string

beforeAll(() => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true
  // antd (tabs, tooltips) observes sizes
  globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as any
})

beforeEach(() => {
  previousLocale = globalLocale.getLocale()
  services = createServices()
  designer = new Designer({ services, shellModelFactory })
  services.provide(DesignerToken, () => designer)
  designer.buildComponentMetasMap(metas)
})

afterEach(() => {
  globalLocale.setLocale(previousLocale)
})

function openNode(componentName: string): INode {
  const doc = designer.project.createDocument({
    componentName: 'Page',
    id: 'page',
    props: {},
    children: [{ componentName, id: 'node', props: {} }],
  } as any)
  doc.open()
  return doc.getNode('node')!
}

async function renderPrimaryPane(componentName: string, locale: string) {
  globalLocale.setLocale(locale)
  const node = openNode(componentName)
  const skeleton = new Skeleton(services)
  services.provide(SkeletonToken, () => skeleton)
  const view = render(
    <SkeletonContext.Provider value={skeleton}>
      <SettingsPrimaryPane designer={designer} />
    </SkeletonContext.Provider>,
  )
  await act(async () => {
    node.select()
  })
  return view
}

const texts = (container: HTMLElement, selector: string) =>
  [...container.querySelectorAll(selector)].map((el) => el.textContent)

async function hoverTip(el: Element) {
  vi.useFakeTimers()
  try {
    fireEvent.mouseEnter(el)
    await act(async () => {
      vi.advanceTimersByTime(1000)
    })
  } finally {
    vi.useRealTimers()
  }
  return [...document.querySelectorAll('.ant-tooltip')]
    .map((el) => el.textContent)
    .join('|')
}

describe('settings pane material texts', () => {
  it.each([
    ['en-US', ['Button'], ['Text', 'Advanced', 'Size']],
    ['zh-CN', ['按钮'], ['文本', '高级', '尺寸']],
  ])('shows i18n titles in %s', async (locale, header, fields) => {
    const { container } = await renderPrimaryPane('I18nButton', locale)
    expect(texts(container, '.lc-settings-breadcrumb-item')).toEqual([
      'Page',
      ...header,
    ])
    expect(texts(container, '.lc-field-title .lc-title-txt')).toEqual(fields)
  })

  it('shows plain-string titles as they are', async () => {
    const { container } = await renderPrimaryPane('PlainButton', 'en-US')
    expect(texts(container, '.lc-field-title .lc-title-txt')).toEqual([
      'Plain text',
      'Plain group',
      'Plain size',
    ])
  })

  it.each([
    ['en-US', 'Label'],
    ['zh-CN', '按钮文字'],
  ])('shows an i18n field tip in %s', async (locale, tip) => {
    const { container } = await renderPrimaryPane('I18nButton', locale)
    const title = container.querySelector('.lc-field-title .lc-title.has-tip')!
    expect(await hoverTip(title)).toContain(tip)
  })

  it('shows a plain-string field tip as it is', async () => {
    const { container } = await renderPrimaryPane('PlainButton', 'en-US')
    const title = container.querySelector('.lc-field-title .lc-title.has-tip')!
    expect(await hoverTip(title)).toContain('Plain tip')
  })

  it.each([
    ['in full above the tip', 50, 'Plain textPlain tip'],
    ['not again when it fits', 100, 'Plain tip'],
  ])('shows a one-line title %s', async (_, clientWidth, tip) => {
    const { container } = await renderPrimaryPane('PlainButton', 'en-US')
    const title = container.querySelector('.lc-field-title .lc-title.has-tip')!
    const label = title.querySelector('.lc-title-txt')!
    Object.defineProperty(label, 'clientWidth', { value: clientWidth })
    Object.defineProperty(label, 'scrollWidth', { value: 100 })
    const shown = await hoverTip(title)
    expect(shown.split('|').at(-1)).toBe(tip)
    expect(label.textContent).toBe('Plain text')
  })

  it.each([
    ['en-US', ['Basic', 'Plain tab']],
    ['zh-CN', ['基础', 'Plain tab']],
  ])('shows group tab titles in %s', async (locale, tabs) => {
    const { container } = await renderPrimaryPane('I18nTabs', locale)
    expect(texts(container, '.ant-tabs-tab .lc-title-txt')).toEqual(tabs)
    expect(texts(container, '.lc-settings-breadcrumb-item')).toEqual([
      'Page',
      locale === 'en-US' ? 'Tabbed' : '标签组件',
    ])
  })
})

describe('Field tip', () => {
  const tipOf = (tip: unknown) => {
    const { container } = render(
      <Field title="Title" name="prop" tip={tip}>
        <span />
      </Field>,
    )
    return container.querySelector('[data-role="tip"]')!.textContent
  }

  it('resolves an i18n tip in the current language', () => {
    globalLocale.setLocale('en-US')
    expect(tipOf(i18n('提示', 'Hint'))).toContain('Hint')
    globalLocale.setLocale('zh-CN')
    expect(tipOf(i18n('提示', 'Hint'))).toContain('提示')
  })

  it('falls back to the other language', () => {
    globalLocale.setLocale('en-US')
    expect(tipOf({ type: 'i18n', 'zh-CN': '仅中文' })).toContain('仅中文')
  })

  it('resolves an i18n tip content', () => {
    globalLocale.setLocale('en-US')
    expect(tipOf({ content: i18n('内容', 'Content') })).toContain('Content')
  })

  it('keeps plain-string tips', () => {
    expect(tipOf('Plain hint')).toContain('Plain hint')
    expect(tipOf({ content: 'Plain content' })).toContain('Plain content')
  })
})

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean
}
