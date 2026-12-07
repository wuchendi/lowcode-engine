import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (skeleton); see https://vant-ui.github.io/vant/#/zh-CN/skeleton
const meta = {
  componentName: 'VanSkeletonImage',
  title: {
    type: 'i18n',
    'zh-CN': '骨架屏 SkeletonImage',
    'en-US': 'Skeleton SkeletonImage',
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
        name: 'imageSize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图片占位图大小',
            'en-US': 'Size of image placeholder',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图片占位图大小',
            'en-US': 'Size of image placeholder',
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
        name: 'imageShape',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图片占位图形状',
            'en-US': 'Shape of image placeholder',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图片占位图形状，可选值为 square',
            'en-US': 'Shape of image placeholder, can be set to square',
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
        'zh-CN': '骨架屏 SkeletonImage',
        'en-US': 'Skeleton SkeletonImage',
      },
      screenshot: './screenshots/skeleton-image.webp',
      schema: {
        componentName: 'VanSkeletonImage',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
