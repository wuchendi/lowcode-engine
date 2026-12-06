import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (skeleton); see https://ant.design/components/skeleton-cn
const meta = {
  componentName: 'Skeleton.Button',
  title: {
    type: 'i18n',
    'zh-CN': '骨架屏 Button',
    'en-US': 'Skeleton Button',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '反馈',
    'en-US': 'Feedback',
  },
  docUrl: 'https://ant.design/components/skeleton-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'active',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否展示动画效果',
            'en-US': 'Show animation effect',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否展示动画效果',
            'en-US': 'Show animation effect',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'block',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'block',
            'en-US': 'block',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '将按钮宽度调整为其父宽度的选项',
            'en-US': 'Option to fit button width to its parent width',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'shape',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定按钮的形状',
            'en-US': 'The shape of button',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指定按钮的形状',
            'en-US': 'Set the shape of button',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'circle',
                value: 'circle',
              },
              {
                title: 'round',
                value: 'round',
              },
              {
                title: 'square',
                value: 'square',
              },
              {
                title: 'default',
                value: 'default',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '按钮的大小',
            'en-US': 'The size of button',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置按钮的大小',
            'en-US': 'Set the size of button',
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
    ],
    supports: {
      style: true,
      className: true,
      events: [],
      loop: true,
      condition: true,
    },
    component: {
      nestingRule: {
        parentWhitelist: ['Skeleton'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '骨架屏 Button',
        'en-US': 'Skeleton Button',
      },
      screenshot: './screenshots/skeleton-button.webp',
      schema: {
        componentName: 'Skeleton.Button',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
