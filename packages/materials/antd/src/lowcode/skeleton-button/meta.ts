import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (skeleton); see https://ant.design/components/skeleton-cn
const meta = {
  componentName: 'Skeleton.Button',
  title: '骨架屏 Button',
  group: 'Ant Design 组件',
  category: '反馈',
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
            'en-US': 'active',
          },
          tip: '是否展示动画效果',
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
          tip: '将按钮宽度调整为其父宽度的选项',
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
            'en-US': 'shape',
          },
          tip: '指定按钮的形状',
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
            'en-US': 'size',
          },
          tip: '设置按钮的大小',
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
      title: '骨架屏 Button',
      screenshot: './screenshots/skeleton-button.webp',
      schema: {
        componentName: 'Skeleton.Button',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
