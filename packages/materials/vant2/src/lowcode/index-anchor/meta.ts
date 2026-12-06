import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (index-bar); see https://vant-ui.github.io/vant/v2/#/zh-CN/index-bar
const meta = {
  componentName: 'VanIndexAnchor',
  title: {
    type: 'i18n',
    'zh-CN': '索引栏 IndexAnchor',
    'en-US': 'IndexBar IndexAnchor',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '导航组件',
    'en-US': 'Navigation Components',
  },
  docUrl: 'https://vant-ui.github.io/vant/v2/#/zh-CN/index-bar',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'index',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '索引字符',
            'en-US': 'Index',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '索引字符',
            'en-US': 'Index',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
        ],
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
    component: {
      isContainer: true,
      nestingRule: {
        parentWhitelist: ['VanIndexBar'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '索引栏 IndexAnchor',
        'en-US': 'IndexBar IndexAnchor',
      },
      screenshot: './screenshots/index-anchor.webp',
      schema: {
        componentName: 'VanIndexAnchor',
        props: {},
        children: '索引栏',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
