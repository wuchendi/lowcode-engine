import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (table); see https://1x.antdv.com/components/table-cn/
const meta = {
  componentName: 'ATable',
  title: {
    type: 'i18n',
    'zh-CN': '表格',
    'en-US': 'Table',
  },
  description: {
    type: 'i18n',
    'zh-CN': '展示行列数据。',
    'en-US': 'A table displays rows of data.',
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
        name: 'tableLayout',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'tableLayout',
            'en-US': 'tableLayout',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '表格元素的 table-layout 属性，设为 fixed 表示内容不会影响列的布局',
            'en-US': 'table-layout attribute of table element',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'auto',
                value: 'auto',
              },
              {
                title: 'fixed',
                value: 'fixed',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'bordered',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否展示外边框和列边框',
            'en-US': 'bordered',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否展示外边框和列边框',
            'en-US': 'Whether to show all table borders',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'childrenColumnName',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定树形结构的列名',
            'en-US': 'childrenColumnName',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指定树形结构的列名',
            'en-US': 'The column contains children to display',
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
        defaultValue: 'children',
      },
      {
        name: 'columns',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '表格列的配置描述',
            'en-US': 'Columns of table config',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '表格列的配置描述，具体项见下表',
            'en-US': 'Columns of table config',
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
                    '() => ({"title":"列","dataIndex":"name","key":Math.random().toString(36).slice(2, 8)})',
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
                        name: 'dataIndex',
                        title: {
                          type: 'i18n',
                          'zh-CN': '数据字段',
                          'en-US': 'Data index',
                        },
                        setter: 'StringSetter',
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
                      },
                      {
                        name: 'width',
                        title: {
                          type: 'i18n',
                          'zh-CN': '宽度',
                          'en-US': 'Width',
                        },
                        setter: [
                          {
                            componentName: 'NumberSetter',
                          },
                          {
                            componentName: 'StringSetter',
                          },
                        ],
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
                        name: 'fixed',
                        title: {
                          type: 'i18n',
                          'zh-CN': '固定列',
                          'en-US': 'Fixed',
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
                            ],
                          },
                        },
                      },
                      {
                        name: 'ellipsis',
                        title: {
                          type: 'i18n',
                          'zh-CN': '自动省略',
                          'en-US': 'Ellipsis',
                        },
                        setter: 'BoolSetter',
                      },
                      {
                        name: 'filters',
                        title: {
                          type: 'i18n',
                          'zh-CN': '筛选项',
                          'en-US': 'Filters',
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
                      },
                      {
                        name: 'customRender',
                        title: {
                          type: 'i18n',
                          'zh-CN': '渲染函数',
                          'en-US': 'Render',
                        },
                        setter: 'FunctionSetter',
                      },
                    ],
                  },
                },
              },
              childrenKey: 'children',
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'components',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '覆盖默认的 table 元素',
            'en-US': 'components',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '覆盖默认的 table 元素',
            'en-US': 'Override default table elements',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'dataSource',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '数据数组',
            'en-US': 'dataSource',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '数据数组',
            'en-US': 'Data record array to be displayed',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'defaultExpandAllRows',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '初始时',
            'en-US': 'Expand all rows initially',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '初始时，是否展开所有行',
            'en-US': 'Expand all rows initially',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'defaultExpandedRowKeys',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '默认展开的行',
            'en-US': 'Initial expanded row keys',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '默认展开的行',
            'en-US': 'Initial expanded row keys',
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
        name: 'expandedRowKeys',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '展开的行',
            'en-US': 'Current expanded row keys',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '展开的行，控制属性。可用 .sync 后缀, 参见 update:expandedRowKeys',
            'en-US':
              'Current expanded row keys. Can be used with .sync, see update:expandedRowKeys.',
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
        name: 'expandedRowRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '额外的展开行',
            'en-US': 'expandedRowRender',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '额外的展开行',
            'en-US': 'Expanded container render for each row',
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
        name: 'expandIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义展开图标',
            'en-US': 'Customize row expand Icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义展开图标',
            'en-US': 'Customize row expand Icon.',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'expandRowByClick',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '通过点击行来展开子行',
            'en-US': 'expandRowByClick',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '通过点击行来展开子行',
            'en-US':
              'Whether to expand row by clicking anywhere in the whole row',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'expandIconColumnIndex',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '展开的图标显示在哪一列',
            'en-US': 'expandIconColumnIndex',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '展开的图标显示在哪一列，如果没有 rowSelection，默认显示在第一列，否则显示在选择框后面',
            'en-US':
              'The index of expandIcon which column will be inserted when expandIconAsCell is false',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'footer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '表格尾部',
            'en-US': 'Table footer renderer',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '表格尾部',
            'en-US': 'Table footer renderer',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'indentSize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '展示树形数据时',
            'en-US': 'indentSize',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '展示树形数据时，每层缩进的宽度，以 px 为单位',
            'en-US': 'Indent size in pixels of tree data',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 15,
      },
      {
        name: 'loading',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '页面是否加载中',
            'en-US': 'Loading status of table',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '页面是否加载中',
            'en-US': 'Loading status of table',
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
        name: 'locale',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '默认文案设置',
            'en-US': 'I18n text including filter',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '默认文案设置，目前包括排序、过滤、空数据文案',
            'en-US': 'i18n text including filter, sort, empty text, etc',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'pagination',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '分页器',
            'en-US': 'Config of pagination',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '分页器，参考配置项或 pagination文档，设为 false 时不展示和进行分页',
            'en-US':
              'Config of pagination. You can ref table pagination config or full pagination document, hide it by setting it to false',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'rowClassName',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '表格行的类名',
            'en-US': "Row's className",
          },
          tip: {
            type: 'i18n',
            'zh-CN': '表格行的类名',
            'en-US': "Row's className",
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
        name: 'rowKey',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '表格行 key 的取值',
            'en-US': "Row's unique key",
          },
          tip: {
            type: 'i18n',
            'zh-CN': '表格行 key 的取值，可以是字符串或一个函数',
            'en-US':
              "Row's unique key, could be a string or function that returns a string",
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
        defaultValue: 'key',
      },
      {
        name: 'rowSelection',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '列表项是否可选择',
            'en-US': 'Row selection config',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '列表项是否可选择，配置项',
            'en-US': 'Row selection config',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'scroll',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '横向或纵向滚动',
            'en-US': 'scroll',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '设置横向或纵向滚动，也可用于指定滚动区域的宽和高，建议为 x 设置一个数字，如果要设置为 true，需要配合样式 .ant-table td { white-space: nowrap; }',
            'en-US':
              'Set horizontal or vertical scrolling, can also be used to specify the width and height of the scroll area. It is recommended to set a number for x, if you want to set it to true, you need to add style .ant-table td { white-space: nowrap; }.',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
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
            'en-US': 'Whether to show table header',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '表格大小',
            'en-US': 'Size of table',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '表格大小',
            'en-US': 'Size of table',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'default',
      },
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '表格标题',
            'en-US': 'Table title renderer',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '表格标题',
            'en-US': 'Table title renderer',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'customHeaderRow',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '头部行属性',
            'en-US': 'customHeaderRow',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置头部行属性',
            'en-US': 'Set props on per header row',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'customRow',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '行属性',
            'en-US': 'Props on per row',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置行属性',
            'en-US': 'Set props on per row',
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
        name: 'getPopupContainer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '表格内各类浮层的渲染节点',
            'en-US': 'getPopupContainer',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置表格内各类浮层的渲染节点，如筛选菜单',
            'en-US': 'the render container of dropdowns in table',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'transformCellText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '数据渲染前可以再次改变',
            'en-US': 'transformCellText',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '数据渲染前可以再次改变，一般用户空数据的默认配置，可以通过 ConfigProvider 全局统一配置',
            'en-US':
              'Data can be changed again before rendering. The default configuration of general user empty data. You can configured globally through ConfigProvider',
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
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '分页、排序、筛选变化时触发',
            'en-US':
              'Callback executed when pagination, filters or sorter is changed',
          },
          template:
            "onChange(extParams) {\n  // Callback executed when pagination, filters or sorter is changed\n  console.log('onChange', extParams)\n}",
        },
        {
          name: 'onExpand',
          description: {
            type: 'i18n',
            'zh-CN': '点击展开图标时触发',
            'en-US': 'Callback executed when the row expand icon is clicked',
          },
          template:
            "onExpand(extParams) {\n  // Callback executed when the row expand icon is clicked\n  console.log('onExpand', extParams)\n}",
        },
        {
          name: 'onExpandedRowsChange',
          description: {
            type: 'i18n',
            'zh-CN': '展开的行变化时触发',
            'en-US': 'Callback executed when the expanded rows change',
          },
          template:
            "onExpandedRowsChange(extParams) {\n  // Callback executed when the expanded rows change\n  console.log('onExpandedRowsChange', extParams)\n}",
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
        componentName: 'ATable',
        props: {
          columns: [
            {
              title: '姓名',
              dataIndex: 'name',
            },
            {
              title: '年龄',
              dataIndex: 'age',
            },
          ],
          dataSource: [
            {
              key: '1',
              name: '张三',
              age: 18,
            },
            {
              key: '2',
              name: '李四',
              age: 20,
            },
          ],
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
