import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (layout); see https://antdv.com/components/layout-cn
const meta = {
  componentName: 'ALayoutHeader',
  title: {
    type: 'i18n',
    'zh-CN': '布局 LayoutHeader',
    'en-US': 'Layout LayoutHeader',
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
  docUrl: 'https://antdv.com/components/layout-cn',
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
      nestingRule: {
        parentWhitelist: ['ALayout'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '布局 LayoutHeader',
        'en-US': 'Layout LayoutHeader',
      },
      screenshot: './screenshots/layout-header.webp',
      schema: {
        componentName: 'ALayoutHeader',
        props: {
          style: {
            color: '#fff',
          },
        },
        children: 'Header',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
