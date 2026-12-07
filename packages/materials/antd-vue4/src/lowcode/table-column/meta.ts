import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (table); see https://antdv.com/components/table-cn
const meta = {
  componentName: 'ATableColumn',
  title: {
    type: 'i18n',
    'zh-CN': '表格 TableColumn',
    'en-US': 'Table TableColumn',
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
        name: 'filterDropdown',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '可以自定义筛选菜单',
            'en-US': 'Customized filter overlay',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '可以自定义筛选菜单，此函数只负责渲染图层，需要自行编写各种交互',
            'en-US': 'Customized filter overlay',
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
        name: 'filterIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义 filter 图标',
            'en-US': 'Customized filter icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义 filter 图标。',
            'en-US': 'Customized filter icon',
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
        parentWhitelist: ['ATable', 'ATableColumnGroup'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '表格 TableColumn',
        'en-US': 'Table TableColumn',
      },
      screenshot: './screenshots/table-column.webp',
      schema: {
        componentName: 'ATableColumn',
        props: {
          title: '列',
          dataIndex: 'name',
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
