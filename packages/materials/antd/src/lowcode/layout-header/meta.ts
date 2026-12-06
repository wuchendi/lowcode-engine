import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (layout); see https://ant.design/components/layout-cn
const meta = {
  componentName: 'Layout.Header',
  title: {
    type: 'i18n',
    'zh-CN': '布局 Header',
    'en-US': 'Layout Header',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '布局',
    'en-US': 'Layout',
  },
  docUrl: 'https://ant.design/components/layout-cn',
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
    component: {
      isContainer: true,
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '布局 Header',
        'en-US': 'Layout Header',
      },
      screenshot: './screenshots/layout-header.webp',
      schema: {
        componentName: 'Layout.Header',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
