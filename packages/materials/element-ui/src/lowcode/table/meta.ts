import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (table); see https://element.eleme.cn/#/zh-CN/component/table
const meta = {
  componentName: 'ElTable',
  title: {
    type: 'i18n',
    'zh-CN': '表格',
    'en-US': 'Table',
  },
  description: {
    type: 'i18n',
    'zh-CN':
      '用于展示多条结构类似的数据，可对数据进行排序、筛选、对比或其他自定义操作。',
    'en-US':
      'Display multiple data with similar format. You can sort, filter, compare your data in a table.',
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
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/table',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'data',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '显示的数据',
            'en-US': 'Table data',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '显示的数据',
            'en-US': 'Table data',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'height',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'Table 的高度',
            'en-US': "Table's height",
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'Table 的高度，默认为自动高度。如果 height 为 number 类型，单位 px；如果 height 为 string 类型，则这个高度会设置为 Table 的 style.height 的值，Table 的高度会受控于外部样式。',
            'en-US':
              "Table's height. By default it has an auto height. If its value is a number, the height is measured in pixels; if its value is a string, the value will be assigned to element's style.height, the height is affected by external styles",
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
        name: 'maxHeight',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'Table 的最大高度',
            'en-US': "Table's max-height",
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Table 的最大高度。合法的值为数字或者单位为 px 的高度。',
            'en-US':
              "Table's max-height. The legal value is a number or the height in px.",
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
        name: 'stripe',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否为斑马纹 table',
            'en-US': 'Whether Table is striped',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否为斑马纹 table',
            'en-US': 'whether Table is striped',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'border',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否带有纵向边框',
            'en-US': 'border',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否带有纵向边框',
            'en-US': 'whether Table has vertical border',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'Table 的尺寸',
            'en-US': 'Size of Table',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Table 的尺寸',
            'en-US': 'size of Table',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'medium',
                value: 'medium',
              },
              {
                title: 'small',
                value: 'small',
              },
              {
                title: 'mini',
                value: 'mini',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'fit',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '列的宽度是否自撑开',
            'en-US': 'fit',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '列的宽度是否自撑开',
            'en-US': 'whether width of column automatically fits its container',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'showHeader',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示表头',
            'en-US': 'showHeader',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示表头',
            'en-US': 'whether Table header is visible',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'highlightCurrentRow',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否要高亮当前行',
            'en-US': 'highlightCurrentRow',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否要高亮当前行',
            'en-US': 'whether current row is highlighted',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'highlightSelectionRow',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否要高亮复选框选中行',
            'en-US': 'highlightSelectionRow',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否要高亮复选框选中行（仅针对开启 selection 有效）',
            'en-US': 'whether selection row is highlighted',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'currentRowKey',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前行的 key',
            'en-US': 'Key of current row',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前行的 key，只写属性',
            'en-US': 'key of current row, a set only prop',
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
        name: 'rowClassName',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'rowClassName',
            'en-US': 'rowClassName',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '行的 className 的回调方法，也可以使用字符串为所有行设置一个固定的 className。',
            'en-US':
              'function that returns custom class names for a row, or a string assigning class names for every row',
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
        name: 'rowStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '行的 style 的回调方法',
            'en-US': 'rowStyle',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '行的 style 的回调方法，也可以使用一个固定的 Object 为所有行设置一样的 Style。',
            'en-US':
              'function that returns custom style for a row, or an object assigning custom style for every row',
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
        name: 'cellClassName',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'cellClassName',
            'en-US': 'cellClassName',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '单元格的 className 的回调方法，也可以使用字符串为所有单元格设置一个固定的 className。',
            'en-US':
              'function that returns custom class names for a cell, or a string assigning class names for every cell',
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
        name: 'cellStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'cellStyle',
            'en-US': 'cellStyle',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '单元格的 style 的回调方法，也可以使用一个固定的 Object 为所有单元格设置一样的 Style。',
            'en-US':
              'function that returns custom style for a cell, or an object assigning custom style for every cell',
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
        name: 'headerRowClassName',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'headerRowClassName',
            'en-US': 'headerRowClassName',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '表头行的 className 的回调方法，也可以使用字符串为所有表头行设置一个固定的 className。',
            'en-US':
              'function that returns custom class names for a row in table header, or a string assigning class names for every row in table header',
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
        name: 'headerRowStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'headerRowStyle',
            'en-US': 'headerRowStyle',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '表头行的 style 的回调方法，也可以使用一个固定的 Object 为所有表头行设置一样的 Style。',
            'en-US':
              'function that returns custom style for a row in table header, or an object assigning custom style for every row in table header',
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
        name: 'headerCellClassName',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'headerCellClassName',
            'en-US': 'headerCellClassName',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '表头单元格的 className 的回调方法，也可以使用字符串为所有表头单元格设置一个固定的 className。',
            'en-US':
              'function that returns custom class names for a cell in table header, or a string assigning class names for every cell in table header',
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
        name: 'headerCellStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'headerCellStyle',
            'en-US': 'headerCellStyle',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '表头单元格的 style 的回调方法，也可以使用一个固定的 Object 为所有表头单元格设置一样的 Style。',
            'en-US':
              'function that returns custom style for a cell in table header, or an object assigning custom style for every cell in table header',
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
        name: 'rowKey',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '行数据的 Key',
            'en-US': 'Key of row data',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '行数据的 Key，用来优化 Table 的渲染；在使用 reserve-selection 功能与显示树形数据时，该属性是必填的。类型为 String 时，支持多层访问：user.info.id，但不支持 user.info[0].id，此种情况请使用 Function。',
            'en-US':
              'key of row data, used for optimizing rendering. Required if reserve-selection is on or display tree data. When its type is String, multi-level access is supported, e.g. user.info.id, but user.info[0].id is not supported, in which case Function should be used.',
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
        name: 'emptyText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '空数据时显示的文本内容',
            'en-US': 'emptyText',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '空数据时显示的文本内容，也可以通过 slot="empty" 设置',
            'en-US':
              'Displayed text when data is empty. You can customize this area with slot="empty"',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'defaultExpandAll',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否默认展开所有行',
            'en-US': 'defaultExpandAll',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '是否默认展开所有行，当 Table 包含展开行存在或者为树形表格时有效',
            'en-US':
              'whether expand all rows by default, works when the table has a column type="expand" or contains tree structure data',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'expandRowKeys',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'expandRowKeys',
            'en-US': 'expandRowKeys',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '可以通过该属性设置 Table 目前的展开行，需要设置 row-key 属性才能使用，该属性为展开行的 keys 数组。',
            'en-US':
              "set expanded rows by this prop, prop's value is the keys of expand rows, you should set row-key before using this prop",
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
        name: 'defaultSort',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'defaultSort',
            'en-US': 'defaultSort',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '默认的排序列的 prop 和顺序。它的prop属性指定默认的排序的列，order指定默认排序的顺序',
            'en-US':
              'set the default sort column and order. property prop is used to set default sort column, property order is used to set default sort order',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'tooltipEffect',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'tooltipEffect',
            'en-US': 'Tooltip effect property',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'tooltip effect 属性',
            'en-US': 'tooltip effect property',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'dark',
                value: 'dark',
              },
              {
                title: 'light',
                value: 'light',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'showSummary',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否在表尾显示合计行',
            'en-US': 'showSummary',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在表尾显示合计行',
            'en-US': 'whether to display a summary row',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'sumText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '合计行第一列的文本',
            'en-US': 'sumText',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '合计行第一列的文本',
            'en-US': 'displayed text for the first column of summary row',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'summaryMethod',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义的合计计算方法',
            'en-US': 'Custom summary method',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义的合计计算方法',
            'en-US': 'custom summary method',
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
        name: 'spanMethod',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '合并行或列的计算方法',
            'en-US': 'spanMethod',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '合并行或列的计算方法',
            'en-US': 'method that returns rowspan and colspan',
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
        name: 'selectOnIndeterminate',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '在多选表格中',
            'en-US': 'selectOnIndeterminate',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '在多选表格中，当仅有部分行被选中时，点击表头的多选框时的行为。若为 true，则选中所有行；若为 false，则取消选择所有行',
            'en-US':
              'controls the behavior of master checkbox in multi-select tables when only some rows are selected (but not all). If true, all rows will be selected, else deselected.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'indent',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '展示树形数据时',
            'en-US': 'indent',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '展示树形数据时，树节点的缩进',
            'en-US': 'horizontal indentation of tree data',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 16,
      },
      {
        name: 'lazy',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否懒加载子节点数据',
            'en-US': 'lazy',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否懒加载子节点数据',
            'en-US': 'whether to lazy loading data',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'load',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '加载子节点数据的函数',
            'en-US': 'load',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '加载子节点数据的函数，lazy 为 true 时生效，函数第二个参数包含了节点的层级信息',
            'en-US':
              'method for loading child row data, only works when lazy is true',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'treeProps',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '渲染嵌套数据的配置选项',
            'en-US': 'treeProps',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '渲染嵌套数据的配置选项',
            'en-US': 'configuration for rendering nested data',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'append',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '插入至表格最后一行之后的内容',
            'en-US': 'append',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '插入至表格最后一行之后的内容，如果需要对表格的内容进行无限滚动操作，可能需要用到这个 slot。若表格有合计行，该 slot 会位于合计行之上。',
            'en-US':
              'Contents to be inserted after the last row. You may need this slot if you want to implement infinite scroll for the table. This slot will be displayed above the summary row if there is one.',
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
          name: 'onSelect',
          description: {
            type: 'i18n',
            'zh-CN': '当用户手动勾选数据行的 Checkbox 时触发的事件',
            'en-US': 'triggers when user clicks the checkbox in a row',
          },
          template:
            "onSelect(extParams) {\n  // triggers when user clicks the checkbox in a row\n  console.log('onSelect', extParams)\n}",
        },
        {
          name: 'onSelect-all',
          description: {
            type: 'i18n',
            'zh-CN': '当用户手动勾选全选 Checkbox 时触发的事件',
            'en-US': 'triggers when user clicks the checkbox in table header',
          },
          template:
            "onSelectAll(extParams) {\n  // triggers when user clicks the checkbox in table header\n  console.log('onSelectAll', extParams)\n}",
        },
        {
          name: 'onSelection-change',
          description: {
            type: 'i18n',
            'zh-CN': '当选择项发生变化时会触发该事件',
            'en-US': 'triggers when selection changes',
          },
          template:
            "onSelectionChange(extParams) {\n  // triggers when selection changes\n  console.log('onSelectionChange', extParams)\n}",
        },
        {
          name: 'onCell-mouse-enter',
          description: {
            type: 'i18n',
            'zh-CN': '当单元格 hover 进入时会触发该事件',
            'en-US': 'triggers when hovering into a cell',
          },
          template:
            "onCellMouseEnter(extParams) {\n  // triggers when hovering into a cell\n  console.log('onCellMouseEnter', extParams)\n}",
        },
        {
          name: 'onCell-mouse-leave',
          description: {
            type: 'i18n',
            'zh-CN': '当单元格 hover 退出时会触发该事件',
            'en-US': 'triggers when hovering out of a cell',
          },
          template:
            "onCellMouseLeave(extParams) {\n  // triggers when hovering out of a cell\n  console.log('onCellMouseLeave', extParams)\n}",
        },
        {
          name: 'onCell-click',
          description: {
            type: 'i18n',
            'zh-CN': '当某个单元格被点击时会触发该事件',
            'en-US': 'triggers when clicking a cell',
          },
          template:
            "onCellClick(extParams) {\n  // triggers when clicking a cell\n  console.log('onCellClick', extParams)\n}",
        },
        {
          name: 'onCell-dblclick',
          description: {
            type: 'i18n',
            'zh-CN': '当某个单元格被双击击时会触发该事件',
            'en-US': 'triggers when double clicking a cell',
          },
          template:
            "onCellDblclick(extParams) {\n  // triggers when double clicking a cell\n  console.log('onCellDblclick', extParams)\n}",
        },
        {
          name: 'onRow-click',
          description: {
            type: 'i18n',
            'zh-CN': '当某一行被点击时会触发该事件',
            'en-US': 'triggers when clicking a row',
          },
          template:
            "onRowClick(extParams) {\n  // triggers when clicking a row\n  console.log('onRowClick', extParams)\n}",
        },
        {
          name: 'onRow-contextmenu',
          description: {
            type: 'i18n',
            'zh-CN': '当某一行被鼠标右键点击时会触发该事件',
            'en-US': 'triggers when user right clicks on a row',
          },
          template:
            "onRowContextmenu(extParams) {\n  // triggers when user right clicks on a row\n  console.log('onRowContextmenu', extParams)\n}",
        },
        {
          name: 'onRow-dblclick',
          description: {
            type: 'i18n',
            'zh-CN': '当某一行被双击时会触发该事件',
            'en-US': 'triggers when double clicking a row',
          },
          template:
            "onRowDblclick(extParams) {\n  // triggers when double clicking a row\n  console.log('onRowDblclick', extParams)\n}",
        },
        {
          name: 'onHeader-click',
          description: {
            type: 'i18n',
            'zh-CN': '当某一列的表头被点击时会触发该事件',
            'en-US': 'triggers when clicking a column header',
          },
          template:
            "onHeaderClick(extParams) {\n  // triggers when clicking a column header\n  console.log('onHeaderClick', extParams)\n}",
        },
        {
          name: 'onHeader-contextmenu',
          description: {
            type: 'i18n',
            'zh-CN': '当某一列的表头被鼠标右键点击时触发该事件',
            'en-US': 'triggers when user right clicks on a column header',
          },
          template:
            "onHeaderContextmenu(extParams) {\n  // triggers when user right clicks on a column header\n  console.log('onHeaderContextmenu', extParams)\n}",
        },
        {
          name: 'onSort-change',
          description: {
            type: 'i18n',
            'zh-CN': '当表格的排序条件发生变化的时候会触发该事件',
            'en-US': "triggers when Table's sorting changes",
          },
          template:
            "onSortChange(extParams) {\n  // triggers when Table's sorting changes\n  console.log('onSortChange', extParams)\n}",
        },
        {
          name: 'onFilter-change',
          description: {
            type: 'i18n',
            'zh-CN':
              '当表格的筛选条件发生变化的时候会触发该事件，参数的值是一个对象，对象的 key 是 column 的 columnKey，对应的 value 为用户选择的筛选条件的数组。',
            'en-US':
              "column's key. If you need to use the filter-change event, this attribute is mandatory to identify which column is being filtered",
          },
          template:
            "onFilterChange(extParams) {\n  // column's key. If you need to use the filter-change event, this attribute is mandatory to identify which column is being filtered\n  console.log('onFilterChange', extParams)\n}",
        },
        {
          name: 'onCurrent-change',
          description: {
            type: 'i18n',
            'zh-CN':
              '当表格的当前行发生变化的时候会触发该事件，如果要高亮当前行，请打开表格的 highlight-current-row 属性',
            'en-US': 'triggers when current row changes',
          },
          template:
            "onCurrentChange(extParams) {\n  // triggers when current row changes\n  console.log('onCurrentChange', extParams)\n}",
        },
        {
          name: 'onHeader-dragend',
          description: {
            type: 'i18n',
            'zh-CN': '当拖动表头改变了列的宽度的时候会触发该事件',
            'en-US':
              "triggers after changing a column's width by dragging the column header's border",
          },
          template:
            "onHeaderDragend(extParams) {\n  // triggers after changing a column's width by dragging the column header's border\n  console.log('onHeaderDragend', extParams)\n}",
        },
        {
          name: 'onExpand-change',
          description: {
            type: 'i18n',
            'zh-CN':
              '当用户对某一行展开或者关闭的时候会触发该事件（展开行时，回调的第二个参数为 expandedRows；树形表格时第二参数为 expanded）',
            'en-US':
              'triggers when user expands or collapses a row (for expandable table, second param is expandedRows; for tree Table, second param is expanded)',
          },
          template:
            "onExpandChange(extParams) {\n  // triggers when user expands or collapses a row (for expandable table, second param is expandedRows; for tree Table, second param is expanded)\n  console.log('onExpandChange', extParams)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {
      isContainer: true,
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '表格',
        'en-US': 'Table',
      },
      screenshot: './screenshots/table.webp',
      schema: {
        componentName: 'ElTable',
        props: {
          data: [
            {
              name: '张三',
              age: 18,
            },
            {
              name: '李四',
              age: 20,
            },
          ],
        },
        children: [
          {
            componentName: 'ElTableColumn',
            props: {
              prop: 'name',
              label: '姓名',
            },
          },
          {
            componentName: 'ElTableColumn',
            props: {
              prop: 'age',
              label: '年龄',
            },
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
