import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (table); see https://ant.design/components/table-cn
const meta = {
  componentName: 'Table',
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
  docUrl: 'https://ant.design/components/table-cn',
  devMode: 'proCode',
  configure: {
    props: [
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
        name: 'column',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '统一列配置',
            'en-US': 'column',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '统一列配置，仅在单列未声明同名属性时生效',
            'en-US':
              'Shared props applied to columns when the same property is not defined on the column itself',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'columns',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '表格列的配置描述',
            'en-US': 'Columns of table',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '表格列的配置描述，具体项见下表',
            'en-US': 'Columns of table',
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
                        name: 'render',
                        title: {
                          type: 'i18n',
                          'zh-CN': '渲染函数',
                          'en-US': 'Render',
                        },
                        setter: 'FunctionSetter',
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
            'zh-CN':
              '覆盖默认的 table 元素，包括通过 ExpandIcon 自定义行展开和全部展开图标',
            'en-US':
              'Override default table elements, including row and expand-all icons through ExpandIcon',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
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
        name: 'expandable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '配置展开属性',
            'en-US': 'Config expandable content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '配置展开属性',
            'en-US': 'Config expandable content',
          },
        },
        setter: 'StringSetter',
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
            'en-US': 'The render container of dropdowns in table',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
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
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'locale',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '默认文案设置',
            'en-US': 'locale',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '默认文案设置，目前包括排序、过滤、空数据文案',
            'en-US': 'The i18n text including filter, sort, empty text, etc',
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
              '分页器，参考配置项或 pagination 文档，设为 false 时不展示和进行分页',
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
            'zh-CN': '表格行是否可选择',
            'en-US': 'Row selection config',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '表格行是否可选择，配置项',
            'en-US': 'Row selection config',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'rowHoverable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'rowHoverable',
            'en-US': 'Row hover',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '表格行是否开启 hover 交互',
            'en-US': 'Row hover',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'scroll',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '表格是否可滚动',
            'en-US': 'scroll',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '表格是否可滚动，也可以指定滚动区域的宽、高，配置项',
            'en-US': 'Whether the table can be scrollable, config',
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
              '表头是否显示下一次排序的 tooltip 提示。当参数类型为对象时，将被设置为 Tooltip 的属性',
            'en-US':
              'The header show next sorter direction tooltip. It will be set as the property of Tooltip if its type is object',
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
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'large',
                value: 'large',
              },
              {
                title: 'medium',
                value: 'medium',
              },
              {
                title: 'small',
                value: 'small',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'large',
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
            'zh-CN': '支持的排序方式，取值为 ascend descend',
            'en-US': 'Supported sort way, could be ascend, descend',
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
        name: 'sticky',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '粘性头部和滚动条',
            'en-US': 'sticky',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置粘性头部和滚动条',
            'en-US': 'Set sticky header and scroll bar',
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
        name: 'summary',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '总结栏',
            'en-US': 'Summary content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '总结栏',
            'en-US': 'Summary content',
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
            'en-US': 'The table-layout attribute of table element',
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
        name: 'virtual',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '支持虚拟列表',
            'en-US': 'Support virtual list',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '支持虚拟列表',
            'en-US': 'Support virtual list',
          },
        },
        setter: 'BoolSetter',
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
            "onChange(...args) {\n  // Callback executed when pagination, filters or sorter is changed\n  console.log('onChange', ...args)\n}",
        },
        {
          name: 'onHeaderRow',
          description: {
            type: 'i18n',
            'zh-CN': '设置头部行属性',
            'en-US': 'Set props on per header row',
          },
          template:
            "onHeaderRow(...args) {\n  // Set props on per header row\n  console.log('onHeaderRow', ...args)\n}",
        },
        {
          name: 'onRow',
          description: {
            type: 'i18n',
            'zh-CN': '设置行属性',
            'en-US': 'Set props on per row',
          },
          template:
            "onRow(...args) {\n  // Set props on per row\n  console.log('onRow', ...args)\n}",
        },
        {
          name: 'onScroll',
          description: {
            type: 'i18n',
            'zh-CN': '表单内容滚动时触发（虚拟滚动下只有垂直滚动会触发事件）',
            'en-US':
              'Triggered when the table body is scrolled. Note that only vertical scrolling will trigger the event when virtual',
          },
          template:
            "onScroll(...args) {\n  // Triggered when the table body is scrolled. Note that only vertical scrolling will trigger the event when virtual\n  console.log('onScroll', ...args)\n}",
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
        componentName: 'Table',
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
