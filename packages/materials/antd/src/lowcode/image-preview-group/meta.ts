import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (image); see https://ant.design/components/image-cn
const meta = {
  componentName: 'Image.PreviewGroup',
  title: '图片 PreviewGroup',
  group: 'Ant Design 组件',
  category: '数据展示',
  docUrl: 'https://ant.design/components/image-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'fallback',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '加载失败容错地址',
            'en-US': 'fallback',
          },
          tip: '加载失败容错地址',
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'items',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '预览数组',
            'en-US': 'items',
          },
          tip: '预览数组',
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'preview',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '预览参数',
            'en-US': 'preview',
          },
          tip: '预览参数，为 false 时禁用',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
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
      title: '图片 PreviewGroup',
      screenshot: './screenshots/image-preview-group.webp',
      schema: {
        componentName: 'Image.PreviewGroup',
        children: [
          {
            componentName: 'Image',
            props: {
              width: 80,
              src: 'https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg',
            },
          },
          {
            componentName: 'Image',
            props: {
              width: 80,
              src: 'https://gw.alipayobjects.com/zos/antfincdn/aPkFc8Sj7n/method-draw-image.svg',
            },
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
