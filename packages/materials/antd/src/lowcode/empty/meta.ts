import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (empty); see https://ant.design/components/empty-cn
const meta = {
  componentName: 'Empty',
  title: '空状态',
  group: 'Ant Design 组件',
  category: '数据展示',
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
            'en-US': 'description',
          },
          tip: '自定义描述内容',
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
            'en-US': 'image',
          },
          tip: '设置显示图片，为 string 时表示自定义图片地址。',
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
      title: '空状态',
      screenshot: './screenshots/empty.webp',
      schema: {
        componentName: 'Empty',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
