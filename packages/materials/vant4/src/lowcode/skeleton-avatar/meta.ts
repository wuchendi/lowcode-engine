import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (skeleton); see https://vant-ui.github.io/vant/#/zh-CN/skeleton
const meta = {
  componentName: 'VanSkeletonAvatar',
  title: {
    type: 'i18n',
    'zh-CN': '骨架屏 SkeletonAvatar',
    'en-US': 'Skeleton SkeletonAvatar',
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
        name: 'avatarSize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '头像占位图大小',
            'en-US': 'Size of avatar placeholder',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '头像占位图大小',
            'en-US': 'Size of avatar placeholder',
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
        defaultValue: '32px',
      },
      {
        name: 'avatarShape',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '头像占位图形状',
            'en-US': 'Shape of avatar placeholder',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '头像占位图形状，可选值为 square',
            'en-US': 'Shape of avatar placeholder, can be set to square',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'round',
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
        'zh-CN': '骨架屏 SkeletonAvatar',
        'en-US': 'Skeleton SkeletonAvatar',
      },
      screenshot: './screenshots/skeleton-avatar.webp',
      schema: {
        componentName: 'VanSkeletonAvatar',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
