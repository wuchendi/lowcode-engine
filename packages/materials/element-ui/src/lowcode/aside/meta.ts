import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (container); see https://element.eleme.cn/#/zh-CN/component/container
const meta = {
  componentName: 'ElAside',
  title: {
    type: 'i18n',
    'zh-CN': '布局容器 Aside',
    'en-US': 'Container Aside',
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
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/container',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'width',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '侧边栏宽度',
            'en-US': 'width',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '侧边栏宽度',
            'en-US': 'width of the side section',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: '300px',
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
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '布局容器 Aside',
        'en-US': 'Container Aside',
      },
      screenshot: './screenshots/aside.webp',
      schema: {
        componentName: 'ElAside',
        children: 'Aside',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
