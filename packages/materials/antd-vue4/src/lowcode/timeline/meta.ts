import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (timeline); see https://antdv.com/components/timeline-cn
const meta = {
  componentName: 'ATimeline',
  title: {
    type: 'i18n',
    'zh-CN': '时间轴',
    'en-US': 'Timeline',
  },
  description: {
    type: 'i18n',
    'zh-CN': '垂直展示的时间流信息。',
    'en-US': 'Vertical display timeline.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '数据展示',
    'en-US': 'Data Display',
  },
  docUrl: 'https://antdv.com/components/timeline-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'mode',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'mode',
            'en-US': 'mode',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '通过设置 mode 可以改变时间轴和内容的相对位置',
            'en-US':
              'By sending alternate the timeline will distribute the nodes to the left and right.',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'left',
                value: 'left',
              },
              {
                title: 'alternate',
                value: 'alternate',
              },
              {
                title: 'right',
                value: 'right',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'pending',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'pending',
            'en-US': 'pending',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指定最后一个幽灵节点是否存在或内容',
            'en-US': "Set the last ghost node's existence or its content",
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'BoolSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'pendingDot',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当最后一个幽灵节点存在時',
            'en-US': 'pendingDot',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当最后一个幽灵节点存在時，指定其时间图点',
            'en-US': 'Set the dot of the last ghost node when pending is true',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'reverse',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '节点排序',
            'en-US': 'Reverse nodes or not',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '节点排序',
            'en-US': 'reverse nodes or not',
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
        'zh-CN': '时间轴',
        'en-US': 'Timeline',
      },
      screenshot: './screenshots/timeline.webp',
      schema: {
        componentName: 'ATimeline',
        children: [
          {
            componentName: 'ATimelineItem',
            props: {},
            children: '事件一',
          },
          {
            componentName: 'ATimelineItem',
            props: {},
            children: '事件二',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
