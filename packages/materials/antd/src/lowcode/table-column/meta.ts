import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (table); see https://ant.design/components/table-cn
const meta = {
  componentName: 'Table.Column',
  title: '表格 Column',
  group: 'Ant Design 组件',
  category: '数据展示',
  docUrl: 'https://ant.design/components/table-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'align',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '列的对齐方式',
            'en-US': 'align',
          },
          tip: '设置列的对齐方式',
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'left',
                value: 'left',
              },
              {
                title: 'right',
                value: 'right',
              },
              {
                title: 'center',
                value: 'center',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'left',
      },
      {
        name: 'colSpan',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '表头列合并',
            'en-US': 'colSpan',
          },
          tip: '表头列合并，设置为 0 时，不渲染',
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'dataIndex',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '列数据在数据项中对应的路径',
            'en-US': 'dataIndex',
          },
          tip: '列数据在数据项中对应的路径，支持通过数组查询嵌套路径',
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'defaultFilteredValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '默认筛选值',
            'en-US': 'defaultFilteredValue',
          },
          tip: '默认筛选值',
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'filterResetToDefaultFilteredValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '点击重置按钮的时候',
            'en-US': 'filterResetToDefaultFilteredValue',
          },
          tip: '点击重置按钮的时候，是否恢复默认筛选值',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'defaultSortOrder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '默认排序顺序',
            'en-US': 'defaultSortOrder',
          },
          tip: '默认排序顺序',
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'ascend',
                value: 'ascend',
              },
              {
                title: 'descend',
                value: 'descend',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'ellipsis',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '超过宽度将自动省略',
            'en-US': 'ellipsis',
          },
          tip: '超过宽度将自动省略，暂不支持和排序筛选一起使用。设置为 true 或 { showTitle?: boolean } 时，表格布局将变成 tableLayout="fixed"。',
        },
        setter: [
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'filterDropdown',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '可以自定义筛选菜单',
            'en-US': 'filterDropdown',
          },
          tip: '可以自定义筛选菜单，此函数只负责渲染图层，需要自行编写各种交互',
        },
        setter: [
          {
            componentName: 'FunctionSetter',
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
        name: 'filtered',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标识数据是否经过过滤',
            'en-US': 'filtered',
          },
          tip: '标识数据是否经过过滤，筛选图标会高亮',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'filteredValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '筛选的受控属性',
            'en-US': 'filteredValue',
          },
          tip: '筛选的受控属性，外界可用此控制列的筛选状态，值为已筛选的 value 数组',
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'filterIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义 filter 图标',
            'en-US': 'filterIcon',
          },
          tip: '自定义 filter 图标。',
        },
        setter: [
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'FunctionSetter',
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
        name: 'filterOnClose',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否在筛选菜单关闭时触发筛选',
            'en-US': 'filterOnClose',
          },
          tip: '是否在筛选菜单关闭时触发筛选',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'filterMultiple',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否多选',
            'en-US': 'filterMultiple',
          },
          tip: '是否多选',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'filterMode',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定筛选菜单的用户界面',
            'en-US': 'filterMode',
          },
          tip: '指定筛选菜单的用户界面',
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'menu',
                value: 'menu',
              },
              {
                title: 'tree',
                value: 'tree',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'menu',
      },
      {
        name: 'filterSearch',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '筛选菜单项是否可搜索',
            'en-US': 'filterSearch',
          },
          tip: '筛选菜单项是否可搜索',
        },
        setter: [
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'JsonSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'filters',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '表头的筛选菜单项',
            'en-US': 'filters',
          },
          tip: '表头的筛选菜单项',
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'filterDropdownProps',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义下拉属性',
            'en-US': 'filterDropdownProps',
          },
          tip: '自定义下拉属性，在 <5.22.0 之前可用 filterDropdownOpen 和 onFilterDropdownOpenChange',
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'fixed',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'IE 下无效）列是否固定',
            'en-US': 'fixed',
          },
          tip: "（IE 下无效）列是否固定，可选 true (等效于 'start') 'start' 'end'",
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
        defaultValue: false,
      },
      {
        name: 'render',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '生成复杂数据的渲染函数',
            'en-US': 'render',
          },
          tip: '生成复杂数据的渲染函数，参数分别为当前单元格的值，当前行数据，行索引',
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'JsonSetter',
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
        name: 'responsive',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'responsive',
            'en-US': 'responsive',
          },
          tip: '响应式 breakpoint 配置列表。未设置则始终可见。',
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'rowScope',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '列范围',
            'en-US': 'rowScope',
          },
          tip: '设置列范围',
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'row',
                value: 'row',
              },
              {
                title: 'rowgroup',
                value: 'rowgroup',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'shouldCellUpdate',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义单元格渲染时机',
            'en-US': 'shouldCellUpdate',
          },
          tip: '自定义单元格渲染时机',
        },
        setter: [
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'JsonSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'showSorterTooltip',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'showSorterTooltip',
            'en-US': 'showSorterTooltip',
          },
          tip: '表头显示下一次排序的 tooltip 提示, 覆盖 table 中 showSorterTooltip',
        },
        setter: [
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'sortDirections',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '支持的排序方式',
            'en-US': 'sortDirections',
          },
          tip: '支持的排序方式，覆盖 Table 中 sortDirections， 取值为 ascend descend',
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'sorter',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '排序函数',
            'en-US': 'sorter',
          },
          tip: '排序函数，本地排序使用一个函数(参考 Array.sort 的 compareFunction)。需要服务端排序可设为 true（单列排序） 或 { multiple: number }（多列排序）',
        },
        setter: [
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'JsonSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'sortOrder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '排序的受控属性',
            'en-US': 'sortOrder',
          },
          tip: '排序的受控属性，外界可用此控制列的排序，可设置为 ascend descend null',
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'ascend',
                value: 'ascend',
              },
              {
                title: 'descend',
                value: 'descend',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'sortIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义 sort 图标',
            'en-US': 'sortIcon',
          },
          tip: '自定义 sort 图标',
        },
        setter: [
          {
            componentName: 'JsonSetter',
          },
          {
            componentName: 'FunctionSetter',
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
            'zh-CN': '列头显示文字',
            'en-US': 'title',
          },
          tip: '列头显示文字（函数用法 3.10.0 后支持）',
        },
        setter: [
          {
            componentName: 'JsonSetter',
          },
          {
            componentName: 'FunctionSetter',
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
        name: 'width',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '列宽度',
            'en-US': 'width',
          },
          tip: '列宽度（指定了也不生效？）',
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'minWidth',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '最小列宽度',
            'en-US': 'minWidth',
          },
          tip: '最小列宽度，只在 tableLayout="auto" 时有效',
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'hidden',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '隐藏列',
            'en-US': 'hidden',
          },
          tip: '隐藏列',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onCell',
          description: '设置单元格属性',
          template:
            "onCell(...args) {\n  // 设置单元格属性\n  console.log('onCell', ...args)\n}",
        },
        {
          name: 'onFilter',
          description: '本地模式下，确定筛选的运行函数',
          template:
            "onFilter(...args) {\n  // 本地模式下，确定筛选的运行函数\n  console.log('onFilter', ...args)\n}",
        },
        {
          name: 'onHeaderCell',
          description: '设置头部单元格属性',
          template:
            "onHeaderCell(...args) {\n  // 设置头部单元格属性\n  console.log('onHeaderCell', ...args)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {
      nestingRule: {
        parentWhitelist: ['Table', 'Table.ColumnGroup'],
      },
    },
  },
  snippets: [
    {
      title: '表格 Column',
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'Table.Column',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
