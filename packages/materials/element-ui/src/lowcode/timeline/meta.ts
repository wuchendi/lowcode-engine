import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (timeline); see https://element.eleme.cn/#/zh-CN/component/timeline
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
    'zh-CN': '其他',
    'en-US': 'Others',
  },
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/timeline',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'reverse',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定节点排序方向',
            'en-US': 'reverse',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指定节点排序方向，默认为正序',
            'en-US':
              'whether the node is ascending or descending, default is ascending',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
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
