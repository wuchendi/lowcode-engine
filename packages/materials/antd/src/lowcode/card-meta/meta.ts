import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (card); see https://ant.design/components/card-cn
const meta = {
  componentName: 'Card.Meta',
  title: '卡片 Meta',
  group: 'Ant Design 组件',
  category: '数据展示',
  docUrl: 'https://ant.design/components/card-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'avatar',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '头像/图标',
            'en-US': 'avatar',
          },
          tip: '头像/图标',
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
        name: 'description',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '描述内容',
            'en-US': 'description',
          },
          tip: '描述内容',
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
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标题内容',
            'en-US': 'title',
          },
          tip: '标题内容',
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
    ],
    supports: {
      style: true,
      className: true,
      events: [],
      loop: true,
      condition: true,
    },
    component: {
      nestingRule: {
        parentWhitelist: ['Card'],
      },
    },
  },
  snippets: [
    {
      title: '卡片 Meta',
      screenshot: './screenshots/card-meta.webp',
      schema: {
        componentName: 'Card.Meta',
        props: {
          title: '标题',
          description: '描述',
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
