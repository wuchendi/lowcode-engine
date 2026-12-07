import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (table-v2); see https://element-plus.org/zh-CN/component/table-v2.html
const meta = {
  componentName: 'ElTableV2',
  title: {
    type: 'i18n',
    'zh-CN': '虚拟化表格 beta',
    'en-US': 'Virtualized Table',
  },
  description: {
    type: 'i18n',
    'zh-CN':
      '在前端开发领域，表格一直都是一个高频出现的组件，尤其是在中后台和数据分析场景。但是，对于 Table V1来说，当一屏里超过 1000 条数据记录时，就会出现卡顿等性能问题，体验不是很好。',
    'en-US':
      'Along with evolutionary web development, table component has always been the most popular component in our web apps especially for dashboards, data analysis. For Table V1, with even just 1000 records of data, it can be very annoying when using it, because of the poor performance.',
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
  docUrl: 'https://element-plus.org/zh-CN/component/table-v2.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'cache',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'cache',
            'en-US': 'cache',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '为了更好的渲染效果预先多加载的行数',
            'en-US':
              'Number of rows rendered in advance to boost the performance',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 2,
      },
      {
        name: 'estimatedRowHeight',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '渲染动态的单元格的预估高度',
            'en-US': 'estimatedRowHeight',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '渲染动态的单元格的预估高度',
            'en-US':
              'The estimated row height for rendering dynamic height rows',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'headerClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'headerClass',
            'en-US': 'headerClass',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'header 部分的自定义 class 名',
            'en-US': 'Customized class name passed to header wrapper',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'headerProps',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'headerProps',
            'en-US': 'headerProps',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'header 部分的自定义 props 名',
            'en-US': 'Customized props name passed to header component',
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
        name: 'headerCellProps',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'headerCellProps',
            'en-US': 'headerCellProps',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'header cell 部分的自定义 props 名',
            'en-US': 'Customized props name passed to header cell component',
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
        name: 'headerHeight',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'headerHeight',
            'en-US': 'headerHeight',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'Header 的高度由height设置。如果传入数组，它会使 header row 等于数组长度',
            'en-US':
              'The height of the header is set by height. If given an array, it renders header rows equal to its length',
          },
        },
        setter: [
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
        defaultValue: 50,
      },
      {
        name: 'footerHeight',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'Footer 部分的高度',
            'en-US': 'footerHeight',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'Footer 部分的高度，当传入值时，这部分将被计算入 table 的高度里',
            'en-US':
              "The height of the footer element, when provided, will be part to the calculation of the table's height.",
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'rowClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'rowClass',
            'en-US': 'rowClass',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'row wrapper 部分的自定义 class 名',
            'en-US': 'Customized class name passed to row wrapper',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'rowKey',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '每行的 key 值',
            'en-US': 'rowKey',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '每行的 key 值，如果不提供，将使用索引 index 代替',
            'en-US':
              'The key of each row, if not provided, will be the index of the row',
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
        defaultValue: 'id',
      },
      {
        name: 'rowProps',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'rowProps',
            'en-US': 'rowProps',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'row component 部分的自定义 class 名',
            'en-US': 'Customized props name passed to row component',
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
        name: 'rowHeight',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '每行的高度',
            'en-US': 'rowHeight',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '每行的高度, 用于计算表的总高度',
            'en-US':
              'The height of each row, used for calculating the total height of the table',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 50,
      },
      {
        name: 'rowEventHandlers',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'rowEventHandlers',
            'en-US': 'rowEventHandlers',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当每行添加了一系列事件处理器时触发',
            'en-US': 'A collection of handlers attached to each row',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'cellProps',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'cellProps',
            'en-US': 'cellProps',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '每个单元格 cell 的自定义 props (除了 header cell 以外)',
            'en-US': 'extra props passed to each cell (except header cells)',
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
        name: 'columns',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '列 column 的配置数组',
            'en-US': 'columns',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '列 column 的配置数组',
            'en-US': 'An array of column definitions.',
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
                    '() => ({"key":Math.random().toString(36).slice(2, 8),"dataKey":"name","title":"列","width":150})',
                },
                props: {
                  config: {
                    items: [
                      {
                        name: 'title',
                        title: {
                          type: 'i18n',
                          'zh-CN': '标题',
                          'en-US': 'Title',
                        },
                        setter: 'StringSetter',
                        isRequired: true,
                      },
                      {
                        name: 'dataKey',
                        title: {
                          type: 'i18n',
                          'zh-CN': '数据字段',
                          'en-US': 'Data key',
                        },
                        setter: 'StringSetter',
                        isRequired: true,
                      },
                      {
                        name: 'width',
                        title: {
                          type: 'i18n',
                          'zh-CN': '宽度',
                          'en-US': 'Width',
                        },
                        setter: 'NumberSetter',
                        isRequired: true,
                      },
                      {
                        name: 'key',
                        title: {
                          type: 'i18n',
                          'zh-CN': '唯一标识',
                          'en-US': 'Key',
                        },
                        setter: 'StringSetter',
                        isRequired: true,
                      },
                      {
                        name: 'align',
                        title: {
                          type: 'i18n',
                          'zh-CN': '对齐方式',
                          'en-US': 'Align',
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
                      },
                      {
                        name: 'flexGrow',
                        title: {
                          type: 'i18n',
                          'zh-CN': '放大比例',
                          'en-US': 'Flex grow',
                        },
                        setter: 'NumberSetter',
                      },
                      {
                        name: 'minWidth',
                        title: {
                          type: 'i18n',
                          'zh-CN': '最小宽度',
                          'en-US': 'Min width',
                        },
                        setter: 'NumberSetter',
                      },
                      {
                        name: 'maxWidth',
                        title: {
                          type: 'i18n',
                          'zh-CN': '最大宽度',
                          'en-US': 'Max width',
                        },
                        setter: 'NumberSetter',
                      },
                      {
                        name: 'sortable',
                        title: {
                          type: 'i18n',
                          'zh-CN': '是否可排序',
                          'en-US': 'Sortable',
                        },
                        setter: 'BoolSetter',
                      },
                      {
                        name: 'hidden',
                        title: {
                          type: 'i18n',
                          'zh-CN': '是否隐藏',
                          'en-US': 'Hidden',
                        },
                        setter: 'BoolSetter',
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
        name: 'data',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '要在表中渲染的数据数组',
            'en-US': 'data',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '要在表中渲染的数据数组',
            'en-US': 'An array of data to be rendered in the table.',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'dataGetter',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'dataGetter',
            'en-US': 'dataGetter',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '一个自定义方法从数据源获取数据',
            'en-US': 'A method to customize data fetch from the data source.',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'fixedData',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'fixedData',
            'en-US': 'fixedData',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '渲染行在表格主内容上方和 header 下方区域的数据',
            'en-US':
              'Data for rendering rows above the main content and below the header',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'expandColumnKey',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'expandColumnKey',
            'en-US': 'expandColumnKey',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '列的 key 来标记哪个行可以被展开',
            'en-US': 'The column key indicates which row is expandable',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'expandedRowKeys',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'expandedRowKeys',
            'en-US': 'expandedRowKeys',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '存放行展开状态的 key 的数组，可以和 v-model 搭配使用',
            'en-US':
              'An array of keys for expanded rows, can be used with v-model',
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
        name: 'defaultExpandedRowKeys',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'defaultExpandedRowKeys',
            'en-US': 'defaultExpandedRowKeys',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '默认展开的行的 key 的数组, 这个数据不是响应式的',
            'en-US':
              'An array of keys for default expanded rows, **NON REACTIVE**',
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
        name: 'fixed',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '单元格宽度是自适应还是固定',
            'en-US': 'fixed',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '单元格宽度是自适应还是固定',
            'en-US':
              "Flag indicates the table column's width to be fixed or flexible.",
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'width',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '表格的宽度',
            'en-US': 'Width of the table',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '表格的宽度',
            'en-US': 'Width of the table',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'height',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '表格的高度',
            'en-US': 'Height of the table',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '表格的高度',
            'en-US': 'Height of the table',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'maxHeight',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '表格的最大高度',
            'en-US': 'maxHeight',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '表格的最大高度',
            'en-US': 'Maximum height of the table',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'indentSize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '树形表的水平缩进',
            'en-US': 'indentSize',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '树形表的水平缩进',
            'en-US': 'horizontal indentation of tree table',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 12,
      },
      {
        name: 'hScrollbarSize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '配置表格的水平滚动条大小',
            'en-US': 'hScrollbarSize',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '配置表格的水平滚动条大小，防止水平和垂直滚动条重叠。',
            'en-US':
              "Indicates the horizontal scrollbar's size for the table, used to prevent the horizontal and vertical scrollbar to collapse",
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 6,
      },
      {
        name: 'vScrollbarSize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '配置表格的垂直滚动条大小',
            'en-US': 'vScrollbarSize',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '配置表格的垂直滚动条大小，防止水平和垂直滚动条重叠。',
            'en-US':
              "Indicates the vertical scrollbar's size for the table, used to prevent the horizontal and vertical scrollbar to collapse",
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 6,
      },
      {
        name: 'scrollbarAlwaysOn',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '如果开启',
            'en-US': 'If true',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '如果开启，滚动条将一直显示，反之只会在鼠标经过时显示。',
            'en-US':
              'If true, the scrollbar will always be shown instead of when mouse is placed above the table',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'sortBy',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '排序方式',
            'en-US': 'Sort indicator',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '排序方式',
            'en-US': 'Sort indicator',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'sortState',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '多个排序',
            'en-US': 'Multiple sort indicator',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '多个排序',
            'en-US': 'Multiple sort indicator',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'cell',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'cell',
            'en-US': 'cell',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'object&lt;CellSlotProps&gt;',
            'en-US': 'cell',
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
        name: 'header',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'header',
            'en-US': 'header',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'object&lt;HeaderSlotProps&gt;',
            'en-US': 'header',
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
        name: 'header-cell',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'header-cell',
            'en-US': 'header-cell',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'object&lt;HeaderCellSlotProps&gt;',
            'en-US': 'header-cell',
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
        name: 'row',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'row',
            'en-US': 'row',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'object&lt;RowSlotProps&gt;',
            'en-US': 'row',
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
        name: 'footer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'footer',
            'en-US': 'footer',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '—',
            'en-US': 'footer',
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
        name: 'empty',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'empty',
            'en-US': 'empty',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '—',
            'en-US': 'empty',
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
        name: 'overlay',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'overlay',
            'en-US': 'overlay',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '—',
            'en-US': 'overlay',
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
      events: [
        {
          name: 'onColumnSort',
          description: {
            type: 'i18n',
            'zh-CN': '列排序时调用',
            'en-US': 'Invoked when column sorted',
          },
          template:
            "onColumnSort(extParams) {\n  // Invoked when column sorted\n  console.log('onColumnSort', extParams)\n}",
        },
        {
          name: 'onExpandedRowsChange',
          description: {
            type: 'i18n',
            'zh-CN': '行展开状态改变时触发',
            'en-US': 'Invoked when expanded rows changed',
          },
          template:
            "onExpandedRowsChange(extParams) {\n  // Invoked when expanded rows changed\n  console.log('onExpandedRowsChange', extParams)\n}",
        },
        {
          name: 'onEndReached',
          description: {
            type: 'i18n',
            'zh-CN':
              '到达表格末尾时触发。回调包含剩余距离，它通常是滚动条高度。',
            'en-US':
              'Invoked when the end of the table is reached. The callback contain the remain distance, it is the usually the scrollbar height.',
          },
          template:
            "onEndReached(extParams) {\n  // Invoked when the end of the table is reached. The callback contain the remain distance, it is the usually the scrollbar height.\n  console.log('onEndReached', extParams)\n}",
        },
        {
          name: 'onScroll',
          description: {
            type: 'i18n',
            'zh-CN': '表格被用户滚动后触发',
            'en-US': 'Invoked after scrolling',
          },
          template:
            "onScroll(extParams) {\n  // Invoked after scrolling\n  console.log('onScroll', extParams)\n}",
        },
        {
          name: 'onRowsRendered',
          description: {
            type: 'i18n',
            'zh-CN': '当行被渲染后触发',
            'en-US': 'Invoked when rows are rendered',
          },
          template:
            "onRowsRendered(extParams) {\n  // Invoked when rows are rendered\n  console.log('onRowsRendered', extParams)\n}",
        },
        {
          name: 'onRowExpand',
          description: {
            type: 'i18n',
            'zh-CN': '点击箭头图标展开/折叠树节点时触发',
            'en-US':
              'Invoked when expand/collapse the tree node by clicking the arrow icon',
          },
          template:
            "onRowExpand(extParams) {\n  // Invoked when expand/collapse the tree node by clicking the arrow icon\n  console.log('onRowExpand', extParams)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '虚拟化表格 beta',
        'en-US': 'Virtualized Table',
      },
      screenshot: './screenshots/table-v2.webp',
      schema: {
        componentName: 'ElTableV2',
        props: {
          columns: [],
          data: [],
          width: 50,
          height: 50,
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
