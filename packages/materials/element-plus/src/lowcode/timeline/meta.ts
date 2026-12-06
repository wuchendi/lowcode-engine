import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (timeline); see https://element-plus.org/zh-CN/component/timeline.html
const meta = {
  componentName: 'ElTimeline',
  title: {
    type: 'i18n',
    'zh-CN': '时间线',
    'en-US': 'Timeline',
  },
  description: {
    type: 'i18n',
    'zh-CN': '可视化地呈现时间流信息。',
    'en-US': 'Visually display timeline.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '数据展示',
    'en-US': 'Data',
  },
  docUrl: 'https://element-plus.org/zh-CN/component/timeline.html',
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
        'zh-CN': '时间线',
        'en-US': 'Timeline',
      },
      screenshot: './screenshots/timeline.webp',
      schema: {
        componentName: 'ElTimeline',
        children: [
          {
            componentName: 'ElTimelineItem',
            props: {},
            children: '事件一',
          },
          {
            componentName: 'ElTimelineItem',
            props: {},
            children: '事件二',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
