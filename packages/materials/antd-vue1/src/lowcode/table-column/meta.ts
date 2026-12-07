import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (table); see https://1x.antdv.com/components/table-cn/
const meta = {
  componentName: 'ATableColumn',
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
  docUrl: 'https://1x.antdv.com/components/table-cn/',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'align',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '列内容的对齐方式',
            'en-US': 'align',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置列内容的对齐方式',
            'en-US': 'specify how content is aligned',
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
        name: 'ellipsis',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '超过宽度将自动省略',
            'en-US': 'Ellipsize cell content',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '超过宽度将自动省略，暂不支持和排序筛选一起使用。 设置为 true 时，表格布局将变成 tableLayout="fixed"。',
            'en-US':
              'ellipsize cell content, not working with sorter and filters for now. tableLayout would be fixed when ellipsis is true.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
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
            'zh-CN': '表头列合并,设置为 0 时，不渲染',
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
            'zh-CN': 'dataIndex',
            'en-US': 'dataIndex',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '列数据在数据项中对应的 key，支持 a.b.c 的嵌套写法',
            'en-US':
              'Display field of the data record, could be set like a.b.c',
          },
        },
        setter: 'StringSetter',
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
        supportVariable: true,
      },
      {
        name: 'filterDropdownVisible',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'filterDropdownVisible',
            'en-US': 'filterDropdownVisible',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '用于控制自定义筛选菜单是否可见。在 template 中可用 .sync 后缀, 参见 update:filterDropdownVisible',
            'en-US':
              'Whether filterDropdown is visible. Can be used with .sync in template, see update:filterDropdownVisible',
          },
        },
        setter: 'BoolSetter',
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
            componentName: 'BoolSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
        defaultValue: false,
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
      {
        name: 'customRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '生成复杂数据的渲染函数',
            'en-US': 'customRender',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '生成复杂数据的渲染函数，参数分别为当前行的值，当前行数据，行索引，@return 里面可以设置表格行/列合并,可参考 demo 表格行/列合并',
            'en-US':
              'Renderer of the table cell. The return value should be a VNode, or an object for colSpan/rowSpan config',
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
              '排序函数，本地排序使用一个函数(参考 Array.sort 的 compareFunction)，需要服务端排序可设为 true',
            'en-US':
              "Sort function for local sort, see Array.sort's compareFunction. If you need sort buttons only, set to true",
          },
        },
        setter: [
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
              "排序的受控属性，外界可用此控制列的排序，可设置为 'ascend' 'descend' false",
            'en-US': "Order of sorted values: 'ascend' 'descend' false",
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
        name: 'sortDirections',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '支持的排序方式',
            'en-US': 'Supported sort way',
          },
          tip: {
            type: 'i18n',
            'zh-CN': "支持的排序方式，取值为 'ascend' 'descend'",
            'en-US': "supported sort way, could be 'ascend', 'descend'",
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
        name: 'width',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '列宽度',
            'en-US': 'Width of this column',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '列宽度',
            'en-US': 'Width of this column',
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
        name: 'customCell',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '单元格属性',
            'en-US': 'Props on per cell',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置单元格属性',
            'en-US': 'Set props on per cell',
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
        name: 'customHeaderCell',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '头部单元格属性',
            'en-US': 'customHeaderCell',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置头部单元格属性',
            'en-US': 'Set props on per header cell',
          },
        },
        setter: 'FunctionSetter',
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
        parentWhitelist: ['ATable', 'ATableColumnGroup'],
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
