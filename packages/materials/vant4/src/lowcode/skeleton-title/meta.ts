import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (skeleton); see https://vant-ui.github.io/vant/#/zh-CN/skeleton
const meta = {
  componentName: 'VanSkeletonTitle',
  title: {
    type: 'i18n',
    'zh-CN': '骨架屏 SkeletonTitle',
    'en-US': 'Skeleton SkeletonTitle',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '展示组件',
    'en-US': 'Display Components',
  },
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/skeleton',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'round',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否将标题显示为圆角风格',
            'en-US': 'round',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否将标题显示为圆角风格',
            'en-US': 'Whether to show round title and paragraph',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'titleWidth',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标题占位图宽度',
            'en-US': 'Title width',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标题占位图宽度',
            'en-US': 'Title width',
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
        defaultValue: '40%',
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
        'zh-CN': '骨架屏 SkeletonTitle',
        'en-US': 'Skeleton SkeletonTitle',
      },
      screenshot: './screenshots/skeleton-title.webp',
      schema: {
        componentName: 'VanSkeletonTitle',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
