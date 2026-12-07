import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (transfer); see https://ant.design/components/transfer-cn
const meta = {
  componentName: 'Transfer',
  title: {
    type: 'i18n',
    'zh-CN': '穿梭框',
    'en-US': 'Transfer',
  },
  description: {
    type: 'i18n',
    'zh-CN': '双栏穿梭选择框。',
    'en-US': 'Double column transfer choice box.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '数据录入',
    'en-US': 'Data Entry',
  },
  docUrl: 'https://ant.design/components/transfer-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'actions',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '操作文案集合',
            'en-US': 'actions',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '操作文案集合，顺序从上至下。当为字符串数组时使用默认的按钮，当为 ReactNode 数组时直接使用自定义元素',
            'en-US':
              'A set of operations that are sorted from top to bottom. When an array of strings is provided, default buttons will be used; when an array of ReactNode is provided, custom elements will be used',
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
        name: 'dataSource',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '数据源',
            'en-US': 'dataSource',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '数据源，其中的数据将会被渲染到左边一栏中，targetKeys 中指定的除外',
            'en-US':
              'Used for setting the source data. The elements that are part of this array will be present the left column. Except the elements whose keys are included in targetKeys prop',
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
                    '() => ({"key":Math.random().toString(36).slice(2, 8),"title":"选项"})',
                },
                props: {
                  config: {
                    items: [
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
                        name: 'title',
                        title: {
                          type: 'i18n',
                          'zh-CN': '文本',
                          'en-US': 'Label',
                        },
                        setter: 'StringSetter',
                        isRequired: true,
                      },
                      {
                        name: 'description',
                        title: {
                          type: 'i18n',
                          'zh-CN': '描述',
                          'en-US': 'Description',
                        },
                        setter: 'StringSetter',
                      },
                      {
                        name: 'disabled',
                        title: {
                          type: 'i18n',
                          'zh-CN': '是否禁用',
                          'en-US': 'Disabled',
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
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用',
            'en-US': 'Whether disabled transfer',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用',
            'en-US': 'Whether disabled transfer',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'selectionsIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义下拉菜单图标',
            'en-US': 'Custom dropdown icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义下拉菜单图标',
            'en-US': 'custom dropdown icon',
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
            componentName: 'StringSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'filterOption',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '根据搜索内容进行筛选',
            'en-US': 'filterOption',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '根据搜索内容进行筛选，接收 inputValue option direction 三个参数，(direction 自5.9.0+支持)，当 option 符合筛选条件时，应返回 true，反之则返回 false',
            'en-US':
              'A function to determine whether an item should show in search result list, only works when searching, (add direction support since 5.9.0+)',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'footer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '底部渲染函数',
            'en-US': 'footer',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '底部渲染函数',
            'en-US': 'A function used for rendering the footer',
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
        name: 'locale',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '各种语言',
            'en-US': 'locale',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '各种语言',
            'en-US':
              'The i18n text including filter, empty text, item unit, etc',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'oneWay',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '展示为单向样式',
            'en-US': 'oneWay',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '展示为单向样式',
            'en-US': 'Display as single direction style',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'pagination',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '使用分页样式',
            'en-US': 'Use pagination',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '使用分页样式，自定义渲染列表下无效',
            'en-US': 'Use pagination. Not work in render props',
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
        name: 'render',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '每行数据渲染函数',
            'en-US': 'render',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '每行数据渲染函数，该函数的入参为 dataSource 中的项，返回值为 ReactElement。或者返回一个普通对象，其中 label 字段为 ReactElement，value 字段为 title',
            'en-US':
              'The function to generate the item shown on a column. Based on an record (element of the dataSource array), this function should return a React element which is generated from that record. Also, it can return a plain object with value and label, label is a React element and value is for title',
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
        name: 'selectAllLabels',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义顶部多选框标题的集合',
            'en-US': 'selectAllLabels',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义顶部多选框标题的集合',
            'en-US':
              'A set of customized labels for select all checkboxes on the header',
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
        name: 'selectedKeys',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '哪些项应该被选中',
            'en-US': 'selectedKeys',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置哪些项应该被选中',
            'en-US': 'A set of keys of selected items',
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
        name: 'showSearch',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示搜索框',
            'en-US': 'If included',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示搜索框，或可对两侧搜索框进行配置',
            'en-US': 'If included, a search box is shown on each column',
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
        name: 'showSelectAll',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否展示全选勾选框',
            'en-US': 'showSelectAll',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否展示全选勾选框',
            'en-US': 'Show select all checkbox on the header',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'status',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '校验状态',
            'en-US': 'Validation status',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置校验状态',
            'en-US': 'Set validation status',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'error',
                value: 'error',
              },
              {
                title: 'warning',
                value: 'warning',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'targetKeys',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'targetKeys',
            'en-US': 'targetKeys',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '显示在右侧框数据的 key 集合',
            'en-US':
              'A set of keys of elements that are listed on the right column',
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
        name: 'titles',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标题集合',
            'en-US': 'titles',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标题集合，顺序从左至右',
            'en-US': 'A set of titles that are sorted from left to right',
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
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '选项在两栏之间转移时的回调函数',
            'en-US':
              'A callback function that is executed when the transfer between columns is complete',
          },
          template:
            "onChange(...args) {\n  // A callback function that is executed when the transfer between columns is complete\n  console.log('onChange', ...args)\n}",
        },
        {
          name: 'onScroll',
          description: {
            type: 'i18n',
            'zh-CN': '选项列表滚动时的回调函数',
            'en-US':
              'A callback function which is executed when scroll options list',
          },
          template:
            "onScroll(...args) {\n  // A callback function which is executed when scroll options list\n  console.log('onScroll', ...args)\n}",
        },
        {
          name: 'onSearch',
          description: {
            type: 'i18n',
            'zh-CN': '搜索框内容时改变时的回调函数',
            'en-US':
              'A callback function which is executed when search field are changed',
          },
          template:
            "onSearch(...args) {\n  // A callback function which is executed when search field are changed\n  console.log('onSearch', ...args)\n}",
        },
        {
          name: 'onSelectChange',
          description: {
            type: 'i18n',
            'zh-CN': '选中项发生改变时的回调函数',
            'en-US':
              'A callback function which is executed when selected items are changed',
          },
          template:
            "onSelectChange(...args) {\n  // A callback function which is executed when selected items are changed\n  console.log('onSelectChange', ...args)\n}",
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
        'zh-CN': '穿梭框',
        'en-US': 'Transfer',
      },
      screenshot: './screenshots/transfer.webp',
      schema: {
        componentName: 'Transfer',
        props: {
          dataSource: [
            {
              key: '1',
              title: '选项一',
            },
            {
              key: '2',
              title: '选项二',
            },
          ],
          render: {
            type: 'JSFunction',
            value: '(item) => item.title',
          },
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
