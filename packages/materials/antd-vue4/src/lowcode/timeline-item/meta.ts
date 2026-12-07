import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (timeline); see https://antdv.com/components/timeline-cn
const meta = {
  componentName: 'ATimelineItem',
  title: {
    type: 'i18n',
    'zh-CN': '时间轴 TimelineItem',
    'en-US': 'Timeline TimelineItem',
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
        name: 'color',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定圆圈颜色 blue',
            'en-US': 'color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指定圆圈颜色 blue, red, green，或自定义的色值',
            'en-US':
              "Set the circle's color to blue, red, green or other custom colors",
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: 'blue',
      },
      {
        name: 'dot',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义时间轴点',
            'en-US': 'Customize timeline dot',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义时间轴点',
            'en-US': 'Customize timeline dot',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'label',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标签',
            'en-US': 'The label',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置标签',
            'en-US': 'Set the label',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'position',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义节点位置',
            'en-US': 'Customize node position',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义节点位置',
            'en-US': 'Customize node position',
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
                title: 'right',
                value: 'right',
              },
            ],
          },
        },
        supportVariable: true,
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
      nestingRule: {
        parentWhitelist: ['ATimeline'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '时间轴 TimelineItem',
        'en-US': 'Timeline TimelineItem',
      },
      screenshot: './screenshots/timeline-item.webp',
      schema: {
        componentName: 'ATimelineItem',
        props: {},
        children: '时间轴',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
