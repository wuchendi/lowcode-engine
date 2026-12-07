import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (container); see https://element.eleme.cn/#/zh-CN/component/container
const meta = {
  componentName: 'ElHeader',
  title: {
    type: 'i18n',
    'zh-CN': '布局容器 Header',
    'en-US': 'Container Header',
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
        name: 'height',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '顶栏高度',
            'en-US': 'Height of the header',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '顶栏高度',
            'en-US': 'height of the header',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: '60px',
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
        'zh-CN': '布局容器 Header',
        'en-US': 'Container Header',
      },
      screenshot: './screenshots/header.webp',
      schema: {
        componentName: 'ElHeader',
        children: 'Header',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
