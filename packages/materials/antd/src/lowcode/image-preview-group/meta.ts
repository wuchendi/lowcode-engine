import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (image); see https://ant.design/components/image-cn
const meta = {
  componentName: 'Image.PreviewGroup',
  title: {
    type: 'i18n',
    'zh-CN': '图片 PreviewGroup',
    'en-US': 'Image PreviewGroup',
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
          tip: {
            type: 'i18n',
            'zh-CN': '加载失败容错地址',
            'en-US': 'Fallback URL for load error',
          },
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
            'en-US': 'Array of preview items',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '预览数组',
            'en-US': 'Array of preview items',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: 'StringSetter',
            },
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
            'en-US': 'Preview configuration',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '预览参数，为 false 时禁用',
            'en-US': 'Preview configuration; disable by setting to false',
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
        'zh-CN': '图片 PreviewGroup',
        'en-US': 'Image PreviewGroup',
      },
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
