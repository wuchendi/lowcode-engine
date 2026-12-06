import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (layout); see https://antdv.com/components/layout-cn
const meta = {
  componentName: 'ALayoutContent',
  title: {
    type: 'i18n',
    'zh-CN': '布局 LayoutContent',
    'en-US': 'Layout LayoutContent',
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
        'zh-CN': '布局 LayoutContent',
        'en-US': 'Layout LayoutContent',
      },
      screenshot: './screenshots/layout-content.webp',
      schema: {
        componentName: 'ALayoutContent',
        props: {
          style: {
            minHeight: '120px',
            padding: '24px 50px',
          },
        },
        children: 'Content',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
