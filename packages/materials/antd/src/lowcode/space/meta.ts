import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (space); see https://ant.design/components/space-cn
const meta = {
  componentName: 'Space',
  title: '间距',
  group: 'Ant Design 组件',
  category: '布局',
  docUrl: 'https://ant.design/components/space-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'align',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '对齐方式',
            'en-US': 'align',
          },
          tip: '对齐方式',
        },
        setter: {
          componentName: 'SelectSetter',
          props: {
            options: [
              {
                title: 'start',
                value: 'start',
              },
              {
                title: 'end',
                value: 'end',
              },
              {
                title: 'center',
                value: 'center',
              },
              {
                title: 'baseline',
                value: 'baseline',
              },
              {
                title: 'stretch',
                value: 'stretch',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'orientation',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '间距方向',
            'en-US': 'orientation',
          },
          tip: '间距方向',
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
        defaultValue: 'horizontal',
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '间距大小',
            'en-US': 'size',
          },
          tip: '间距大小',
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'small',
      },
      {
        name: 'separator',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '分隔符',
            'en-US': 'separator',
          },
          tip: '设置分隔符',
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
        ],
        supportVariable: true,
      },
      {
        name: 'vertical',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否垂直',
            'en-US': 'vertical',
          },
          tip: '是否垂直，和 orientation 同时配置以 orientation 优先',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'wrap',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否自动换行',
            'en-US': 'wrap',
          },
          tip: '是否自动换行，仅在 horizontal 时有效',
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
      title: '间距',
      screenshot: './screenshots/space.webp',
      schema: {
        componentName: 'Space',
        props: {},
        children: [
          {
            componentName: 'Button',
            props: {},
            children: '按钮一',
          },
          {
            componentName: 'Button',
            props: {},
            children: '按钮二',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
