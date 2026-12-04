import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (image); see https://ant.design/components/image-cn
const meta = {
  componentName: 'Image',
  title: '图片',
  group: 'Ant Design 组件',
  category: '数据展示',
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
            'en-US': 'alt',
          },
          tip: '图像描述',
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
          tip: '加载失败容错地址',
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
            'en-US': 'height',
          },
          tip: '图像高度',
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
            'en-US': 'placeholder',
          },
          tip: '加载占位，支持 ReactNode 或配置对象',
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
            'en-US': 'preview',
          },
          tip: '预览参数，为 false 时禁用',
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
            'en-US': 'src',
          },
          tip: '图片地址',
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
            'en-US': 'width',
          },
          tip: '图像宽度',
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
          description: '加载错误回调',
          template:
            "onError(...args) {\n  // 加载错误回调\n  console.log('onError', ...args)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: '图片',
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
