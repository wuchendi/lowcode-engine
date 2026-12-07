import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (table); see https://ant.design/components/table-cn
const meta = {
  componentName: 'Table.Column',
  title: {
    type: 'i18n',
    'zh-CN': '表格 Column',
    'en-US': 'Table Column',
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
        name: 'align',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '列的对齐方式',
            'en-US': 'align',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置列的对齐方式',
            'en-US': 'The specify which way that column is aligned',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '表头列合并，设置为 0 时，不渲染',
            'en-US': "Span of this column's title",
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '列数据在数据项中对应的路径，支持通过数组查询嵌套路径',
            'en-US':
              'Display field of the data record, support nest path by string array',
          },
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
            'en-US': 'Default filtered values',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '默认筛选值',
            'en-US': 'Default filtered values',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: 'StringSetter',
            },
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
            'en-US': 'Click the reset button',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '点击重置按钮的时候，是否恢复默认筛选值',
            'en-US':
              'click the reset button, whether to restore the default filter',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '默认排序顺序',
            'en-US': 'Default order of sorted values',
          },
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
            'en-US': 'The ellipsis cell content',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '超过宽度将自动省略，暂不支持和排序筛选一起使用。设置为 true 或 { showTitle?: boolean } 时，表格布局将变成 tableLayout="fixed"。',
            'en-US':
              'The ellipsis cell content, not working with sorter and filters for now.tableLayout would be fixed when ellipsis is true or { showTitle?: boolean }',
          },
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
            'en-US': 'Customized filter overlay',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '可以自定义筛选菜单，此函数只负责渲染图层，需要自行编写各种交互',
            'en-US': 'Customized filter overlay',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '标识数据是否经过过滤，筛选图标会高亮',
            'en-US': 'Whether the dataSource is filtered',
          },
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
            'en-US': 'Controlled filtered value',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '筛选的受控属性，外界可用此控制列的筛选状态，值为已筛选的 value 数组',
            'en-US': 'Controlled filtered value, filter icon will highlight',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: 'StringSetter',
            },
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
            'en-US': 'Customized filter icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义 filter 图标。',
            'en-US': 'Customized filter icon',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'antd',
              component: 'Icon',
              nameProp: 'type',
            },
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'FunctionSetter',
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
          tip: {
            type: 'i18n',
            'zh-CN': '是否在筛选菜单关闭时触发筛选',
            'en-US': 'Whether to trigger filter when the filter menu closes',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '是否多选',
            'en-US': 'Whether multiple filters can be selected',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '指定筛选菜单的用户界面',
            'en-US': 'To specify the filter interface',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '筛选菜单项是否可搜索',
            'en-US': 'Whether to be searchable for filter menu',
          },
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
            'en-US': 'Filter menu config',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '表头的筛选菜单项',
            'en-US': 'Filter menu config',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: {
                componentName: 'ObjectSetter',
                initialValue: {
                  type: 'JSFunction',
                  value:
                    '() => ({"text":"选项","value":Math.random().toString(36).slice(2, 8)})',
                },
                props: {
                  config: {
                    items: [
                      {
                        name: 'text',
                        title: {
                          type: 'i18n',
                          'zh-CN': '文本',
                          'en-US': 'Text',
                        },
                        setter: 'StringSetter',
                        isRequired: true,
                      },
                      {
                        name: 'value',
                        title: {
                          type: 'i18n',
                          'zh-CN': '值',
                          'en-US': 'Value',
                        },
                        setter: [
                          {
                            componentName: 'StringSetter',
                          },
                          {
                            componentName: 'NumberSetter',
                          },
                        ],
                        isRequired: true,
                      },
                    ],
                  },
                },
              },
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'filterDropdownProps',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义下拉属性',
            'en-US': 'Customized dropdown props',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '自定义下拉属性，在 <5.22.0 之前可用 filterDropdownOpen 和 onFilterDropdownOpenChange',
            'en-US':
              'Customized dropdown props, filterDropdownOpen and onFilterDropdownOpenChange were available before <5.22.0',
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
            'zh-CN':
              "（IE 下无效）列是否固定，可选 true (等效于 'start') 'start' 'end'",
            'en-US':
              "(IE not support) Set column to be fixed: true(same as 'start') 'start' 'end'",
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
          tip: {
            type: 'i18n',
            'zh-CN':
              '生成复杂数据的渲染函数，参数分别为当前单元格的值，当前行数据，行索引',
            'en-US':
              'Renderer of the table cell. value is the value of current cell; record is the value object of current row; index is the row number. The return value should be a ReactNode',
          },
        },
        setter: [
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'StringSetter',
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
          tip: {
            type: 'i18n',
            'zh-CN': '响应式 breakpoint 配置列表。未设置则始终可见。',
            'en-US':
              'The list of breakpoints at which to display this column. Always visible if not set',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: {
                componentName: 'SelectSetter',
                props: {
                  options: [
                    {
                      title: 'xs',
                      value: 'xs',
                    },
                    {
                      title: 'sm',
                      value: 'sm',
                    },
                    {
                      title: 'md',
                      value: 'md',
                    },
                    {
                      title: 'lg',
                      value: 'lg',
                    },
                    {
                      title: 'xl',
                      value: 'xl',
                    },
                    {
                      title: 'xxl',
                      value: 'xxl',
                    },
                  ],
                },
              },
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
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
          tip: {
            type: 'i18n',
            'zh-CN': '设置列范围',
            'en-US': 'Set scope attribute for all cells in this column',
          },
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
            'en-US': 'Control cell render logic',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义单元格渲染时机',
            'en-US': 'Control cell render logic',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN':
              '表头显示下一次排序的 tooltip 提示, 覆盖 table 中 showSorterTooltip',
            'en-US':
              'If header show next sorter direction tooltip, override showSorterTooltip in table',
          },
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
            'en-US': 'Supported sort way',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '支持的排序方式，覆盖 Table 中 sortDirections， 取值为 ascend descend',
            'en-US':
              'Supported sort way, override sortDirections in Table, could be ascend, descend',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: 'StringSetter',
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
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
          tip: {
            type: 'i18n',
            'zh-CN':
              '排序函数，本地排序使用一个函数(参考 Array.sort 的 compareFunction)。需要服务端排序可设为 true（单列排序） 或 { multiple: number }（多列排序）',
            'en-US':
              "Sort function for local sort, see Array.sort's compareFunction. If it is server-side sorting, set to true, but if you want to support multi-column sorting, you can set it to { multiple: number }",
          },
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
        name: 'sortOrder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '排序的受控属性',
            'en-US': 'Order of sorted values',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '排序的受控属性，外界可用此控制列的排序，可设置为 ascend descend null',
            'en-US': 'Order of sorted values: ascend descend null',
          },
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
            'en-US': 'Customized sort icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义 sort 图标',
            'en-US': 'Customized sort icon',
          },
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
            'en-US': 'Title of this column',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '列头显示文字（函数用法 3.10.0 后支持）',
            'en-US': 'Title of this column',
          },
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
            'en-US': 'Width of this column',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '列宽度（指定了也不生效？）',
            'en-US': 'Width of this column (width not working?)',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '最小列宽度，只在 tableLayout="auto" 时有效',
            'en-US':
              'Min width of this column, only works when tableLayout="auto"',
          },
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
            'en-US': 'Hidden this column',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '隐藏列',
            'en-US': 'Hidden this column',
          },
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
          description: {
            type: 'i18n',
            'zh-CN': '设置单元格属性',
            'en-US': 'Set props on per cell',
          },
          template:
            "onCell(...args) {\n  // Set props on per cell\n  console.log('onCell', ...args)\n}",
        },
        {
          name: 'onFilter',
          description: {
            type: 'i18n',
            'zh-CN': '本地模式下，确定筛选的运行函数',
            'en-US':
              'Function that determines if the row is displayed when filtered',
          },
          template:
            "onFilter(...args) {\n  // Function that determines if the row is displayed when filtered\n  console.log('onFilter', ...args)\n}",
        },
        {
          name: 'onHeaderCell',
          description: {
            type: 'i18n',
            'zh-CN': '设置头部单元格属性',
            'en-US': 'Set props on per header cell',
          },
          template:
            "onHeaderCell(...args) {\n  // Set props on per header cell\n  console.log('onHeaderCell', ...args)\n}",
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
      title: {
        type: 'i18n',
        'zh-CN': '表格 Column',
        'en-US': 'Table Column',
      },
      screenshot: './screenshots/table-column.webp',
      schema: {
        componentName: 'Table.Column',
        props: {
          title: '列',
          dataIndex: 'name',
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
