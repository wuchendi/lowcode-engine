import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (empty); see https://element-plus.org/zh-CN/component/empty.html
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
  docUrl: 'https://element-plus.org/zh-CN/component/empty.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'image',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'empty 组件的图像地址',
            'en-US': 'Image URL of empty',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'empty 组件的图像地址',
            'en-US': 'image URL of empty',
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
            'zh-CN': 'empty 组件的图像尺寸',
            'en-US': 'Image size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'empty 组件的图像尺寸（宽度）',
            'en-US': 'image size (width) of empty',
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
            'zh-CN': 'empty 组件的描述信息',
            'en-US': 'Description of empty',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'empty 组件的描述信息',
            'en-US': 'description of empty',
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
