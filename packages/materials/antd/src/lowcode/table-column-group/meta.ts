import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (table); see https://ant.design/components/table-cn
const meta = {
  componentName: 'Table.ColumnGroup',
  title: '表格 ColumnGroup',
  group: 'Ant Design 组件',
  category: '数据展示',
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
            'en-US': 'title',
          },
          tip: '列头显示文字',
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
        parentWhitelist: ['Table'],
      },
    },
  },
  snippets: [
    {
      title: '表格 ColumnGroup',
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'Table.ColumnGroup',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
