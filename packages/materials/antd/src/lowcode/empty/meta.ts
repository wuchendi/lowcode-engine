import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (empty); see https://ant.design/components/empty-cn
const meta = {
  componentName: 'Empty',
  title: {
    type: 'i18n',
    'zh-CN': '空状态',
    'en-US': 'Empty',
  },
  description: {
    type: 'i18n',
    'zh-CN': '空状态时的展示占位图。',
    'en-US': 'Empty state placeholder.',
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
  docUrl: 'https://ant.design/components/empty-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'description',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义描述内容',
            'en-US': 'Customize description',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义描述内容',
            'en-US': 'Customize description',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
        ],
        supportVariable: true,
      },
      {
        name: 'image',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '显示图片',
            'en-US': 'Customize image',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置显示图片，为 string 时表示自定义图片地址。',
            'en-US':
              'Customize image. Will treat as image url when string provided',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
        ],
        supportVariable: true,
        defaultValue: 'PRESENTED_IMAGE_DEFAULT',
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
        'zh-CN': '空状态',
        'en-US': 'Empty',
      },
      screenshot: './screenshots/empty.webp',
      schema: {
        componentName: 'Empty',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
