import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (layout); see https://antdv.com/components/layout-cn
const meta = {
  componentName: 'ALayoutFooter',
  title: {
    type: 'i18n',
    'zh-CN': '布局 LayoutFooter',
    'en-US': 'Layout LayoutFooter',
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
        'zh-CN': '布局 LayoutFooter',
        'en-US': 'Layout LayoutFooter',
      },
      screenshot: './screenshots/layout-footer.webp',
      schema: {
        componentName: 'ALayoutFooter',
        props: {},
        children: 'Footer',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
