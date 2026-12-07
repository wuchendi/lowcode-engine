import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (table); see https://1x.antdv.com/components/table-cn/
const meta = {
  componentName: 'ATableColumnGroup',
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
  docUrl: 'https://1x.antdv.com/components/table-cn/',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '列头显示文字',
            'en-US': 'Title of this column',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '列头显示文字',
            'en-US': 'Title of this column',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'fixed',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '列是否固定',
            'en-US': 'Column to be fixed',
          },
          tip: {
            type: 'i18n',
            'zh-CN': "列是否固定，可选 true(等效于 left) 'left' 'right'",
            'en-US':
              "Set column to be fixed: true(same as left) 'left' 'right'",
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'BoolSetter',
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
        parentWhitelist: ['ATable'],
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
        componentName: 'ATableColumnGroup',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
