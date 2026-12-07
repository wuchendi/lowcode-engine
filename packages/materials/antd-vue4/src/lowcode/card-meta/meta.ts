import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (card); see https://antdv.com/components/card-cn
const meta = {
  componentName: 'ACardMeta',
  title: {
    type: 'i18n',
    'zh-CN': '卡片 CardMeta',
    'en-US': 'Card CardMeta',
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
  docUrl: 'https://antdv.com/components/card-cn',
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
            'en-US': 'avatar or icon',
          },
        },
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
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
            'en-US': 'description content',
          },
        },
        setter: 'StringSetter',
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
            'en-US': 'title content',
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
      nestingRule: {
        parentWhitelist: ['ACard'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '卡片 CardMeta',
        'en-US': 'Card CardMeta',
      },
      screenshot: './screenshots/card-meta.webp',
      schema: {
        componentName: 'ACardMeta',
        props: {
          title: '标题',
          description: '描述',
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
