import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (timeline); see https://ant.design/components/timeline-cn
const meta = {
  componentName: 'Timeline',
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
  docUrl: 'https://ant.design/components/timeline-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'items',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选项配置',
            'en-US': 'Each node of timeline',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选项配置',
            'en-US': 'Each node of timeline',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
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
              'By sending alternate the timeline will distribute the nodes to the left and right',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'start',
                value: 'start',
              },
              {
                title: 'alternate',
                value: 'alternate',
              },
              {
                title: 'end',
                value: 'end',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'start',
      },
      {
        name: 'orientation',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '时间轴的方向',
            'en-US': 'orientation',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置时间轴的方向',
            'en-US': 'Set the direction of the timeline',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'vertical',
                value: 'vertical',
              },
              {
                title: 'horizontal',
                value: 'horizontal',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'vertical',
      },
      {
        name: 'reverse',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '节点排序',
            'en-US': 'reverse',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '节点排序',
            'en-US': 'Whether reverse nodes or not',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'titleSpan',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标题占比空间',
            'en-US': 'The title span space',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置标题占比空间，为到 dot 中心点距离',
            'en-US':
              'Set the title span space. It is the distance to the center of the dot',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
        ],
        supportVariable: true,
        defaultValue: 12,
      },
      {
        name: 'variant',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '样式变体',
            'en-US': 'Config style variant',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置样式变体',
            'en-US': 'Config style variant',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'filled',
                value: 'filled',
              },
              {
                title: 'outlined',
                value: 'outlined',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'outlined',
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [],
      loop: true,
      condition: true,
    },
    component: {},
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
        componentName: 'Timeline',
        props: {
          items: [
            {
              content: '事件一',
            },
            {
              content: '事件二',
            },
          ],
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
