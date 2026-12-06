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
            'zh-CN': 'type',
            'en-US': 'Type of the column',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'type of the column. If set to selection, the column will display checkbox. If set to index, the column will display index of the row (staring from 1). If set to expand, the column will display expand icon',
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
              'customize indices for each row, works on columns with type=index',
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
            'zh-CN': 'label',
            'en-US': 'Column label',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'column label',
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
            'zh-CN': 'columnKey',
            'en-US': "Column's key",
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              "column's key. If you need to use the filter-change event, you need this attribute to identify which column is being filtered",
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
            'zh-CN': 'prop',
            'en-US': 'Field name',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'field name. You can also use its alias: property',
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
            'zh-CN': 'width',
            'en-US': 'Column width',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'column width',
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
            'zh-CN': 'minWidth',
            'en-US': 'Column minimum width',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'column minimum width. Columns with width has a fixed width, while columns with min-width has a width that is distributed in proportion',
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
            'zh-CN': 'fixed',
            'en-US': 'fixed',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'whether column is fixed at left / right. Will be fixed at left if true',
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
            'zh-CN': 'render function for table header of this column',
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
            'zh-CN': 'sortable',
            'en-US': 'sortable',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              "whether column can be sorted. Remote sorting can be done by setting this attribute to 'custom' and listening to the sort-change event of Table",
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
            'zh-CN': 'sortMethod',
            'en-US': 'Sorting method',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'sorting method, works when sortable is true. Should return a number, just like Array.sort',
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
            'zh-CN': 'sortBy',
            'en-US': 'sortBy',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'specify which property to sort by, works when sortable is true and sort-method is undefined. If set to an Array, the column will sequentially sort by the next property if the previous one is equal',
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
              'the order of the sorting strategies used when sorting the data, works when sortable is true. Accepts an array, as the user clicks on the header, the column is sorted in order of the elements in the array',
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
              'whether column width can be resized, works when border of el-table is true',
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
            'zh-CN': 'formatter',
            'en-US': 'formatter',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'function that formats cell content',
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
            'zh-CN':
              'whether to hide extra content and show them in a tooltip when hovering on the cell',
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
            'zh-CN': 'align',
            'en-US': 'Alignment',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'alignment',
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
            'zh-CN': 'headerAlign',
            'en-US': 'headerAlign',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'alignment of the table header. If omitted, the value of the above align attribute will be applied',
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
            'zh-CN': 'className',
            'en-US': 'className',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'class name of cells in the column',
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
            'zh-CN': 'labelClassName',
            'en-US': 'labelClassName',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'class name of the label of this column',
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
              "function that determines if a certain row can be selected, works when type is 'selection'",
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
            'zh-CN': 'reserveSelection',
            'en-US': 'reserveSelection',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              "whether to reserve selection after data refreshing, works when type is 'selection'. Note that row-key is required for this to work",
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
            'zh-CN': 'filters',
            'en-US': 'filters',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'an array of data filtering options. For each element in this array, text and value are required',
            'en-US':
              'an array of data filtering options. For each element in this array, text and value are required',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'filterPlacement',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'filterPlacement',
            'en-US': 'filterPlacement',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'placement for the filter dropdown',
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
            'zh-CN': 'className for the filter dropdown',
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
            'zh-CN': 'filterMultiple',
            'en-US': 'filterMultiple',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'whether data filtering supports multiple options',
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
            'zh-CN': 'filterMethod',
            'en-US': 'Data filtering method',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'data filtering method. If filter-multiple is on, this method will be called multiple times for each row, and a row will display if one of the calls returns true',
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
            'zh-CN': 'filteredValue',
            'en-US': 'filteredValue',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'filter value for selected data, might be useful when table header is rendered with render-header',
            'en-US':
              'filter value for selected data, might be useful when table header is rendered with render-header',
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
        name: 'tooltipFormatter',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'tooltipFormatter',
            'en-US': 'tooltipFormatter',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'customize tooltip content when using show-overflow-tooltip',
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
            'zh-CN': 'header',
            'en-US': 'header',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Custom content for table header',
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
            'zh-CN': 'filter-icon',
            'en-US': 'filter-icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Custom content for filter icon',
            'en-US': 'Custom content for filter icon',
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
        name: 'expand',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'expand',
            'en-US': 'expand',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'Custom content for expand columns. The expandable property is supported starting from v2.13.2.',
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
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'ElTableColumn',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
