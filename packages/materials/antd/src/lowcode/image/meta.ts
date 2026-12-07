import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (image); see https://ant.design/components/image-cn
const meta = {
  componentName: 'Image',
  title: {
    type: 'i18n',
    'zh-CN': '图片',
    'en-US': 'Image',
  },
  description: {
    type: 'i18n',
    'zh-CN': '可预览的图片。',
    'en-US': 'Preview-able image.',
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
        name: 'alt',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图像描述',
            'en-US': 'Image description',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图像描述',
            'en-US': 'Image description',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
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
            'en-US': 'Fallback URL when load fails',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'height',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图像高度',
            'en-US': 'Image height',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图像高度',
            'en-US': 'Image height',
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
      },
      {
        name: 'placeholder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '加载占位',
            'en-US': 'Loading placeholder',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '加载占位，支持 ReactNode 或配置对象',
            'en-US': 'Loading placeholder, supports ReactNode or config object',
          },
        },
        setter: 'StringSetter',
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
            'en-US': 'Preview configuration; set to false to disable',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'src',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图片地址',
            'en-US': 'Image URL',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图片地址',
            'en-US': 'Image URL',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'width',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图像宽度',
            'en-US': 'Image width',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图像宽度',
            'en-US': 'Image width',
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
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onError',
          description: {
            type: 'i18n',
            'zh-CN': '加载错误回调',
            'en-US': 'Callback when loading error occurs',
          },
          template:
            "onError(...args) {\n  // Callback when loading error occurs\n  console.log('onError', ...args)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '图片',
        'en-US': 'Image',
      },
      screenshot: './screenshots/image.webp',
      schema: {
        componentName: 'Image',
        props: {
          width: 120,
          src: 'https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg',
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
