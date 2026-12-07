import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (icon); see https://element.eleme.cn/#/zh-CN/component/icon
const meta = {
  componentName: 'ElIcon',
  title: {
    type: 'i18n',
    'zh-CN': '图标',
    'en-US': 'Icon',
  },
  description: {
    type: 'i18n',
    'zh-CN': '提供了一套常用的图标集合。',
    'en-US': 'Element provides a set of common icons.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '基础组件',
    'en-US': 'Basic',
  },
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/icon',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'name',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图标名称',
            'en-US': 'Icon name',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图标名称，即不带 el-icon- 前缀的图标类名，例如 search',
            'en-US':
              'Icon name, the icon class without el-icon-, such as search',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
    ],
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
        'zh-CN': '图标',
        'en-US': 'Icon',
      },
      screenshot: './screenshots/icon.webp',
      schema: {
        componentName: 'ElIcon',
        props: {
          name: 'star-on',
          style: {
            fontSize: '24px',
          },
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
