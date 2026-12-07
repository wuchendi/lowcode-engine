import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (table); see https://antdv.com/components/table-cn
const meta = {
  componentName: 'ATableColumnGroup',
  title: {
    type: 'i18n',
    'zh-CN': '表格 TableColumnGroup',
    'en-US': 'Table TableColumnGroup',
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
  docUrl: 'https://antdv.com/components/table-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '列头显示文字',
            'en-US': 'Table title renderer',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '列头显示文字',
            'en-US': 'Table title renderer',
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
      isContainer: true,
      nestingRule: {
        parentWhitelist: ['ATable'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '表格 TableColumnGroup',
        'en-US': 'Table TableColumnGroup',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'ATableColumnGroup',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
