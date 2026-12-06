import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (image); see https://antdv.com/components/image-cn
const meta = {
  componentName: 'AImagePreviewGroup',
  title: {
    type: 'i18n',
    'zh-CN': '图片 ImagePreviewGroup',
    'en-US': 'Image ImagePreviewGroup',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '数据展示',
    'en-US': 'Data Display',
  },
  docUrl: 'https://antdv.com/components/image-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'preview',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '预览参数',
            'en-US': 'Preview config',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '预览参数，为 false 时禁用',
            'en-US': 'preview config, disabled when false',
          },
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
    component: {
      isContainer: true,
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '图片 ImagePreviewGroup',
        'en-US': 'Image ImagePreviewGroup',
      },
      screenshot: './screenshots/image-preview-group.webp',
      schema: {
        componentName: 'AImagePreviewGroup',
        children: [
          {
            componentName: 'AImage',
            props: {
              width: 80,
              src: 'https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg',
            },
          },
          {
            componentName: 'AImage',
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
