import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (table); see https://element-plus.org/zh-CN/component/table.html
const meta = {
  componentName: 'ElTableColumn',
  title: {
    type: 'i18n',
    'zh-CN': '表格 TableColumn',
    'en-US': 'Table TableColumn',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '数据展示',
    'en-US': 'Data',
  },
  docUrl: 'https://element-plus.org/zh-CN/component/table.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '对应列的类型',
            'en-US': 'Type of the column',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '对应列的类型。如果设置了selection则显示多选框；如果设置了 index 则显示该行的索引（从 1 开始计算）；如果设置了 expand 则显示为一个可展开的按钮',
            'en-US':
              'type of the column. If set to selection, the column will display checkbox. If set to index, the column will display index of the row (staring from 1). If set to expand, the column will display expand icon',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'default',
                value: 'default',
              },
              {
                title: 'selection',
                value: 'selection',
              },
              {
                title: 'index',
                value: 'index',
              },
              {
                title: 'expand',
                value: 'expand',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'default',
      },
      {
        name: 'index',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'index',
            'en-US': 'index',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '如果设置了 type=index，可以通过传递 index 属性来自定义索引',
            'en-US':
              'customize indices for each row, works on columns with type=index',
          },
        },
        setter: [
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'label',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '显示的标题',
            'en-US': 'Column label',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '显示的标题',
            'en-US': 'column label',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'columnKey',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'column 的 key',
            'en-US': "Column's key",
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'column 的 key， column 的 key， 如果需要使用 filter-change 事件，则需要此属性标识是哪个 column 的筛选条件',
            'en-US':
              "column's key. If you need to use the filter-change event, you need this attribute to identify which column is being filtered",
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'prop',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '字段名称对应列内容的字段名',
            'en-US': 'Field name',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '字段名称对应列内容的字段名， 也可以使用 property属性',
            'en-US': 'field name. You can also use its alias: property',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'width',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '对应列的宽度',
            'en-US': 'Column width',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '对应列的宽度',
            'en-US': 'column width',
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
            'zh-CN': '对应列的最小宽度',
            'en-US': 'Column minimum width',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '对应列的最小宽度，对应列的最小宽度， 与 width 的区别是 width 是固定的，min-width 会把剩余宽度按比例分配给设置了 min-width 的列',
            'en-US':
              'column minimum width. Columns with width has a fixed width, while columns with min-width has a width that is distributed in proportion',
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
        name: 'fixed',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '列是否固定在左侧或者右侧',
            'en-US': 'fixed',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '列是否固定在左侧或者右侧。 true 表示固定在左侧',
            'en-US':
              'whether column is fixed at left / right. Will be fixed at left if true',
          },
        },
        setter: [
          {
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
              ],
            },
          },
          {
            componentName: 'BoolSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'renderHeader',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'renderHeader',
            'en-US': 'renderHeader',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '列标题 Label 区域渲染使用的 Function',
            'en-US': 'render function for table header of this column',
          },
        },
        setter: [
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
        name: 'sortable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '对应列是否可以排序',
            'en-US': 'sortable',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '对应列是否可以排序，如果设置为 &#39;custom&#39;，则代表用户希望远程排序，需要监听 Table 的 sort-change 事件',
            'en-US':
              "whether column can be sorted. Remote sorting can be done by setting this attribute to 'custom' and listening to the sort-change event of Table",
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
      {
        name: 'sortMethod',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定数据按照哪个属性进行排序',
            'en-US': 'Sorting method',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '指定数据按照哪个属性进行排序，仅当sortable设置为true的时候有效。应该如同 Array.sort 那样返回一个 Number',
            'en-US':
              'sorting method, works when sortable is true. Should return a number, just like Array.sort',
          },
        },
        setter: [
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'sortBy',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定数据按照哪个属性进行排序',
            'en-US': 'sortBy',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '指定数据按照哪个属性进行排序，仅当 sortable 设置为 true 且没有设置 sort-method 的时候有效。如果 sort-by 为数组，则先按照第 1 个属性排序，如果第 1 个相等，再按照第 2 个排序，以此类推',
            'en-US':
              'specify which property to sort by, works when sortable is true and sort-method is undefined. If set to an Array, the column will sequentially sort by the next property if the previous one is equal',
          },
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
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'sortOrders',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'sortOrders',
            'en-US': 'sortOrders',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '数据在排序时所使用排序策略的轮转顺序，仅当 sortable 为 true 时有效。需传入一个数组，随着用户点击表头，该列依次按照数组中元素的顺序进行排序',
            'en-US':
              'the order of the sorting strategies used when sorting the data, works when sortable is true. Accepts an array, as the user clicks on the header, the column is sorted in order of the elements in the array',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'resizable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'resizable',
            'en-US': 'resizable',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '对应列是否可以通过拖动改变宽度（需要在 el-table 上设置 border 属性为真）',
            'en-US':
              'whether column width can be resized, works when border of el-table is true',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'formatter',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '用来格式化内容',
            'en-US': 'formatter',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '用来格式化内容',
            'en-US': 'function that formats cell content',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'showOverflowTooltip',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'showOverflowTooltip',
            'en-US': 'showOverflowTooltip',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当内容过长被隐藏时显示 tooltip',
            'en-US':
              'whether to hide extra content and show them in a tooltip when hovering on the cell',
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
        name: 'align',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '对齐方式',
            'en-US': 'Alignment',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '对齐方式',
            'en-US': 'alignment',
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
                title: 'center',
                value: 'center',
              },
              {
                title: 'right',
                value: 'right',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'left',
      },
      {
        name: 'headerAlign',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '表头对齐方式',
            'en-US': 'headerAlign',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '表头对齐方式，若不设置该项，则使用表格的对齐方式',
            'en-US':
              'alignment of the table header. If omitted, the value of the above align attribute will be applied',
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
                title: 'center',
                value: 'center',
              },
              {
                title: 'right',
                value: 'right',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'left',
      },
      {
        name: 'className',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '列的 className',
            'en-US': 'className',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '列的 className',
            'en-US': 'class name of cells in the column',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'labelClassName',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前列标题的自定义类名',
            'en-US': 'labelClassName',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前列标题的自定义类名',
            'en-US': 'class name of the label of this column',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'selectable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'selectable',
            'en-US': 'selectable',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '仅对 type=selection 的列有效，类型为 Function，Function 的返回值用来决定这一行的 CheckBox 是否可以勾选',
            'en-US':
              "function that determines if a certain row can be selected, works when type is 'selection'",
          },
        },
        setter: [
          {
            componentName: 'NumberSetter',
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
        name: 'reserveSelection',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '数据刷新后是否保留选项',
            'en-US': 'reserveSelection',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '数据刷新后是否保留选项，仅对  type=selection 的列有效，请注意， 需指定 row-key 来让这个功能生效。',
            'en-US':
              "whether to reserve selection after data refreshing, works when type is 'selection'. Note that row-key is required for this to work",
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'filters',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '数据过滤的选项',
            'en-US': 'filters',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '数据过滤的选项， 数组格式，数组中的元素需要有 text 和 value 属性。数组中的每个元素都需要有 text 和 value 属性。',
            'en-US':
              'an array of data filtering options. For each element in this array, text and value are required',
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
        name: 'filterPlacement',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '过滤弹出框的定位',
            'en-US': 'filterPlacement',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '过滤弹出框的定位',
            'en-US': 'placement for the filter dropdown',
          },
        },
        setter: {
          componentName: 'SelectSetter',
          props: {
            options: [
              {
                title: 'top',
                value: 'top',
              },
              {
                title: 'top-start',
                value: 'top-start',
              },
              {
                title: 'top-end',
                value: 'top-end',
              },
              {
                title: 'bottom',
                value: 'bottom',
              },
              {
                title: 'bottom-start',
                value: 'bottom-start',
              },
              {
                title: 'bottom-end',
                value: 'bottom-end',
              },
              {
                title: 'left',
                value: 'left',
              },
              {
                title: 'left-start',
                value: 'left-start',
              },
              {
                title: 'left-end',
                value: 'left-end',
              },
              {
                title: 'right',
                value: 'right',
              },
              {
                title: 'right-start',
                value: 'right-start',
              },
              {
                title: 'right-end',
                value: 'right-end',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'filterClassName',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'filterClassName',
            'en-US': 'filterClassName',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '过滤弹出框的 className',
            'en-US': 'className for the filter dropdown',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'filterMultiple',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '数据过滤的选项是否多选',
            'en-US': 'filterMultiple',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '数据过滤的选项是否多选',
            'en-US': 'whether data filtering supports multiple options',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'filterMethod',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '数据过滤使用的方法',
            'en-US': 'Data filtering method',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '数据过滤使用的方法，如果是多选的筛选项，对每一条数据会执行多次，任意一次返回 true 就会显示。',
            'en-US':
              'data filtering method. If filter-multiple is on, this method will be called multiple times for each row, and a row will display if one of the calls returns true',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'filteredValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选中的数据过滤项',
            'en-US': 'filteredValue',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '选中的数据过滤项，如果需要自定义表头过滤的渲染方式，可能会需要此属性。',
            'en-US':
              'filter value for selected data, might be useful when table header is rendered with render-header',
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
        name: 'tooltipFormatter',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'tooltipFormatter',
            'en-US': 'tooltipFormatter',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '使用 show-overflow-tooltip 时自定义 tooltip 内容',
            'en-US':
              'customize tooltip content when using show-overflow-tooltip',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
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
        name: 'header',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义表头的内容',
            'en-US': 'header',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义表头的内容，',
            'en-US': 'Custom content for table header',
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
        name: 'filter-icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义 filter 图标',
            'en-US': 'filter-icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义 filter 图标',
            'en-US': 'Custom content for filter icon',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'element-plus',
              component: 'ElSvgIcon',
              nameProp: 'name',
              wrapper: 'ElIcon',
            },
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
        ],
      },
      {
        name: 'expand',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'expand',
            'en-US': 'expand',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '展开列的自定义内容从 v2.13.2 开始支持 expandable 属性。',
            'en-US':
              'Custom content for expand columns. The expandable property is supported starting from v2.13.2.',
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
        parentWhitelist: ['ElTable'],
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
        componentName: 'ElTableColumn',
        props: {
          prop: 'name',
          label: '列',
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
