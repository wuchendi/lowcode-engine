import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (space); see https://ant.design/components/space-cn
const meta = {
  componentName: 'Space.Compact',
  title: {
    type: 'i18n',
    'zh-CN': '间距 Compact',
    'en-US': 'Space Compact',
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
    props: [
      {
        name: 'block',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '将宽度调整为父元素宽度的选项',
            'en-US': 'block',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '将宽度调整为父元素宽度的选项',
            'en-US': "Option to fit width to its parent\\'s width",
          },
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
            'en-US': 'Direction of layout',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指定排列方向',
            'en-US': 'Set direction of layout',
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
        defaultValue: 'horizontal',
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '子组件大小',
            'en-US': 'Child component size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '子组件大小',
            'en-US': 'Set child component size',
          },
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
            'en-US': 'Orientation',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否垂直，和 orientation 同时配置以 orientation 优先',
            'en-US':
              'Orientation, Simultaneously configure with orientation and prioritize orientation',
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
        'zh-CN': '间距 Compact',
        'en-US': 'Space Compact',
      },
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
