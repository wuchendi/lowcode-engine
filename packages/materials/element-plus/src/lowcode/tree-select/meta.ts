import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (tree-select); see https://element-plus.org/zh-CN/component/tree-select.html
const meta = {
  componentName: 'ElTreeSelect',
  title: {
    type: 'i18n',
    'zh-CN': '树形选择',
    'en-US': 'TreeSelect',
  },
  description: {
    type: 'i18n',
    'zh-CN':
      '含有下拉菜单的树形选择器，结合了 el-tree 和 el-select 两个组件的功能。',
    'en-US':
      'The tree selector of the dropdown menu, it combines the functions of components el-tree and el-select.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '表单组件',
    'en-US': 'Form',
  },
  docUrl: 'https://element-plus.org/zh-CN/component/tree-select.html',
  devMode: 'proCode',
  configure: {
    props: [],
    supports: {
      style: true,
      className: true,
      events: [],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '树形选择',
        'en-US': 'TreeSelect',
      },
      screenshot: './screenshots/tree-select.webp',
      schema: {
        componentName: 'ElTreeSelect',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
