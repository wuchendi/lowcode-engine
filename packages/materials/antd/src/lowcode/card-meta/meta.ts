import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (card); see https://ant.design/components/card-cn
const meta = {
  componentName: 'Card.Meta',
  title: {
    type: 'i18n',
    'zh-CN': '卡片 Meta',
    'en-US': 'Card Meta',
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
            'en-US': 'Avatar or icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '头像/图标',
            'en-US': 'Avatar or icon',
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
        name: 'description',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '描述内容',
            'en-US': 'Description content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '描述内容',
            'en-US': 'Description content',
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
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标题内容',
            'en-US': 'Title content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标题内容',
            'en-US': 'Title content',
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
      title: {
        type: 'i18n',
        'zh-CN': '卡片 Meta',
        'en-US': 'Card Meta',
      },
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
