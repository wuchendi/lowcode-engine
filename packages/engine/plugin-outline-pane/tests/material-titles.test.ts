import { globalLocale } from '@cdlab996/lowcode-editor-core'
import type {
  IPublicTypeComponentMetadata,
  IPublicTypeRootSchema,
} from '@cdlab996/lowcode-types'
import { matchTreeNode } from '../src/views/filter-tree'
import { createTree } from './context'

const metas: IPublicTypeComponentMetadata[] = [
  {
    componentName: 'I18nButton',
    title: { type: 'i18n', 'zh-CN': '按钮', 'en-US': 'Button' },
  },
  { componentName: 'ZhButton', title: { type: 'i18n', 'zh-CN': '仅中文' } },
  { componentName: 'EnButton', title: { type: 'i18n', 'en-US': 'English' } },
  {
    componentName: 'ConfigButton',
    title: { label: { type: 'i18n', 'zh-CN': '配置', 'en-US': 'Config' } },
  },
]

const schema = {
  componentName: 'Page',
  id: 'root',
  props: {},
  children: [
    { componentName: 'I18nButton', id: 'i18n', props: {} },
    { componentName: 'ZhButton', id: 'zh', props: {} },
    { componentName: 'EnButton', id: 'en', props: {} },
    { componentName: 'ConfigButton', id: 'config', props: {} },
    // Text has the plain-string meta title 'Text title'
    { componentName: 'Text', id: 'text', props: {} },
    { componentName: 'I18nButton', id: 'named', props: {}, title: 'Mine' },
  ],
} as IPublicTypeRootSchema

let previousLocale: string
beforeEach(() => {
  previousLocale = globalLocale.getLocale()
})
afterEach(() => {
  globalLocale.setLocale(previousLocale)
})

describe('outline titles of materials', () => {
  it.each([
    ['en-US', 'i18n', 'Button'],
    ['zh-CN', 'i18n', '按钮'],
    ['en-US', 'zh', '仅中文'],
    ['zh-CN', 'en', 'English'],
    ['en-US', 'config', 'Config'],
    ['zh-CN', 'config', '配置'],
    ['en-US', 'text', 'Text'],
    ['zh-CN', 'text', 'Text title'],
    ['en-US', 'named', 'Mine'],
    ['zh-CN', 'named', 'Mine'],
  ])('shows in %s the title of %s as %s', (locale, id, label) => {
    globalLocale.setLocale(locale)
    const { treeNodeOf } = createTree(schema, metas)
    expect(treeNodeOf(id).titleLabel).toBe(label)
  })

  it.each([
    ['en-US', 'Butt', ['root', 'i18n']],
    ['en-US', '按钮', ['root']],
    ['zh-CN', '按钮', ['root', 'i18n']],
    ['zh-CN', 'Button', ['root']],
    ['en-US', '仅中文', ['root', 'zh']],
    ['zh-CN', 'Eng', ['root', 'en']],
    ['zh-CN', 'Text title', ['root', 'text']],
    ['en-US', 'Mine', ['root', 'named']],
  ])('filters in %s by %s', (locale, keywords, expected) => {
    globalLocale.setLocale(locale)
    const { tree, treeNodeOf } = createTree(schema, metas)
    matchTreeNode(tree.root!, keywords, [])
    const ids = ['root', 'i18n', 'zh', 'en', 'config', 'text', 'named']
    expect(
      ids.filter((id) => {
        const { filterWorking, matchSelf } = treeNodeOf(id).filterReult
        return filterWorking && matchSelf
      }),
    ).toEqual(expected)
  })
})
