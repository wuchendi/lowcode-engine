import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (empty); see https://vant-ui.github.io/vant/#/zh-CN/empty
const meta = {
  componentName: 'VanEmpty',
  title: {
    type: 'i18n',
    'zh-CN': '空状态',
    'en-US': 'Empty',
  },
  description: {
    type: 'i18n',
    'zh-CN': '空状态时的占位提示。',
    'en-US': 'Occupation reminder when empty.',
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
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/empty',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'image',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图片类型',
            'en-US': 'Image type',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '图片类型，可选值为 error network search，支持传入图片 URL',
            'en-US':
              'Image type, can be set to error network search or image URL',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'error',
                value: 'error',
              },
              {
                title: 'network',
                value: 'network',
              },
              {
                title: 'search',
                value: 'search',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'default',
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
            'zh-CN': '图片大小，默认单位为 px',
            'en-US': 'Image size',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'description',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图片下方的描述文字',
            'en-US': 'Description',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图片下方的描述文字',
            'en-US': 'Description',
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
        componentName: 'VanEmpty',
        props: {},
        children: '空状态',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
