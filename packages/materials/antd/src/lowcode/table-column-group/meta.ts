import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (table); see https://ant.design/components/table-cn
const meta = {
  componentName: 'Table.ColumnGroup',
  title: {
    type: 'i18n',
    'zh-CN': '表格 ColumnGroup',
    'en-US': 'Table ColumnGroup',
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
  docUrl: 'https://ant.design/components/table-cn',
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
      isContainer: true,
      nestingRule: {
        parentWhitelist: ['Table'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '表格 ColumnGroup',
        'en-US': 'Table ColumnGroup',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'Table.ColumnGroup',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
