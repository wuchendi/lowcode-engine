import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (empty); see https://element.eleme.cn/#/zh-CN/component/empty
const meta = {
  componentName: 'ElEmpty',
  title: {
    type: 'i18n',
    'zh-CN': '空状态',
    'en-US': 'Empty',
  },
  description: {
    type: 'i18n',
    'zh-CN': '空状态时的占位提示。',
    'en-US': 'Placeholder hints for empty states.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '数据展示',
    'en-US': 'Data',
  },
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/empty',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'image',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图片地址',
            'en-US': 'Image URL',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图片地址',
            'en-US': 'image URL',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'imageSize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图片大小',
            'en-US': 'Image size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图片大小（宽度）',
            'en-US': 'image size (width)',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'description',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '文本描述',
            'en-US': 'Description',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '文本描述',
            'en-US': 'description',
          },
        },
        setter: 'StringSetter',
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
    component: {
      isContainer: true,
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '空状态',
        'en-US': 'Empty',
      },
      screenshot: './screenshots/empty.webp',
      schema: {
        componentName: 'ElEmpty',
        props: {},
        children: '空状态',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
