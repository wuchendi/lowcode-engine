import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (space); see https://ant.design/components/space-cn
const meta = {
  componentName: 'Space.Addon',
  title: {
    type: 'i18n',
    'zh-CN': '间距 Addon',
    'en-US': 'Space Addon',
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
  docUrl: 'https://ant.design/components/space-cn',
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
        'zh-CN': '间距 Addon',
        'en-US': 'Space Addon',
      },
      screenshot: './screenshots/space-addon.webp',
      schema: {
        componentName: 'Space.Addon',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
