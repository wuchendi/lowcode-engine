import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (list); see https://1x.antdv.com/components/list-cn/
const meta = {
  componentName: 'AListItemMeta',
  title: {
    type: 'i18n',
    'zh-CN': '列表 Meta',
    'en-US': 'List Meta',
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
  docUrl: 'https://1x.antdv.com/components/list-cn/',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'avatar',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '列表元素的图标',
            'en-US': 'avatar',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '列表元素的图标',
            'en-US': 'The avatar of list item',
          },
        },
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
      },
      {
        name: 'description',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '列表元素的描述内容',
            'en-US': 'description',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '列表元素的描述内容',
            'en-US': 'The description of list item',
          },
        },
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
      },
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '列表元素的标题',
            'en-US': 'title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '列表元素的标题',
            'en-US': 'The title of list item',
          },
        },
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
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
        parentWhitelist: ['AListItem'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '列表 Meta',
        'en-US': 'List Meta',
      },
      screenshot: './screenshots/list-item-meta.webp',
      schema: {
        componentName: 'AListItemMeta',
        props: {
          title: '标题',
          description: '描述',
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
