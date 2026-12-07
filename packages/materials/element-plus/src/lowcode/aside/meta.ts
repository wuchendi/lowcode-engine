import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (container); see https://element-plus.org/zh-CN/component/container.html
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
  docUrl: 'https://element-plus.org/zh-CN/component/container.html',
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
        props: {},
        children: '布局容器',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
