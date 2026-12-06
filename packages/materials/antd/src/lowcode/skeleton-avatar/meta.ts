import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (skeleton); see https://ant.design/components/skeleton-cn
const meta = {
  componentName: 'Skeleton.Avatar',
  title: {
    type: 'i18n',
    'zh-CN': '骨架屏 Avatar',
    'en-US': 'Skeleton Avatar',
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
            'zh-CN': '是否展示动画效果，只在独立使用头像时有效',
            'en-US':
              'Show animation effect, only valid when used avatar independently',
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
            'zh-CN': '指定头像的形状',
            'en-US': 'The shape of avatar',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指定头像的形状',
            'en-US': 'Set the shape of avatar',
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
                title: 'square',
                value: 'square',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'circle',
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '头像占位图的大小',
            'en-US': 'The size of avatar',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置头像占位图的大小',
            'en-US': 'Set the size of avatar',
          },
        },
        setter: [
          {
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
          {
            componentName: 'NumberSetter',
          },
        ],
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
    component: {},
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '骨架屏 Avatar',
        'en-US': 'Skeleton Avatar',
      },
      screenshot: './screenshots/skeleton-avatar.webp',
      schema: {
        componentName: 'Skeleton.Avatar',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
