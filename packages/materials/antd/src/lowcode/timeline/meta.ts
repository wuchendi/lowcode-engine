import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (timeline); see https://ant.design/components/timeline-cn
const meta = {
  componentName: 'Timeline',
  title: '时间轴',
  group: 'Ant Design 组件',
  category: '数据展示',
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
            'en-US': 'items',
          },
          tip: '选项配置',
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
          tip: '通过设置 mode 可以改变时间轴和内容的相对位置',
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
          tip: '设置时间轴的方向',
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
          tip: '节点排序',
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
            'en-US': 'titleSpan',
          },
          tip: '设置标题占比空间，为到 dot 中心点距离',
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
            'en-US': 'variant',
          },
          tip: '设置样式变体',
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
      title: '时间轴',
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
