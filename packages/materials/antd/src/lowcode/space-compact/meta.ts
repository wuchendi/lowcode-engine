import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (space); see https://ant.design/components/space-cn
const meta = {
  componentName: 'Space.Compact',
  title: '间距 Compact',
  group: 'Ant Design 组件',
  category: '布局',
  docUrl: 'https://ant.design/components/space-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'block',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '将宽度调整为父元素宽度的选项',
            'en-US': 'block',
          },
          tip: '将宽度调整为父元素宽度的选项',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'orientation',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定排列方向',
            'en-US': 'orientation',
          },
          tip: '指定排列方向',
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
            'zh-CN': '子组件大小',
            'en-US': 'size',
          },
          tip: '子组件大小',
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'large',
                value: 'large',
              },
              {
                title: 'medium',
                value: 'medium',
              },
              {
                title: 'small',
                value: 'small',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'medium',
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
      title: '间距 Compact',
      screenshot: './screenshots/space-compact.webp',
      schema: {
        componentName: 'Space.Compact',
        children: [
          {
            componentName: 'Input',
            props: {},
          },
          {
            componentName: 'Button',
            props: {
              type: 'primary',
            },
            children: '提交',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
