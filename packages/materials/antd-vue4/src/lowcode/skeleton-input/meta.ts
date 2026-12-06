import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (skeleton); see https://antdv.com/components/skeleton-cn
const meta = {
  componentName: 'ASkeletonInput',
  title: {
    type: 'i18n',
    'zh-CN': '骨架屏 SkeletonInput',
    'en-US': 'Skeleton SkeletonInput',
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
  docUrl: 'https://antdv.com/components/skeleton-cn',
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
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框的大小',
            'en-US': 'Size of the input',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框的大小',
            'en-US': 'Size of the input',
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
                title: 'small',
                value: 'small',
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
        name: 'block',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '撑满父元素的宽度',
            'en-US': 'Fit the parent width',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '撑满父元素的宽度',
            'en-US': 'Fit the parent width',
          },
        },
        setter: 'BoolSetter',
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
    component: {},
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '骨架屏 SkeletonInput',
        'en-US': 'Skeleton SkeletonInput',
      },
      screenshot: './screenshots/skeleton-input.webp',
      schema: {
        componentName: 'ASkeletonInput',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
