import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (transfer); see https://ant.design/components/transfer-cn
const meta = {
  componentName: 'Transfer',
  title: '穿梭框',
  group: 'Ant Design 组件',
  category: '数据录入',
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
          tip: '操作文案集合，顺序从上至下。当为字符串数组时使用默认的按钮，当为 ReactNode 数组时直接使用自定义元素',
        },
        setter: [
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
        name: 'dataSource',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '数据源',
            'en-US': 'dataSource',
          },
          tip: '数据源，其中的数据将会被渲染到左边一栏中，targetKeys 中指定的除外',
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用',
            'en-US': 'disabled',
          },
          tip: '是否禁用',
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
            'en-US': 'selectionsIcon',
          },
          tip: '自定义下拉菜单图标',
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
        name: 'filterOption',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '根据搜索内容进行筛选',
            'en-US': 'filterOption',
          },
          tip: '根据搜索内容进行筛选，接收 inputValue option direction 三个参数，(direction 自5.9.0+支持)，当 option 符合筛选条件时，应返回 true，反之则返回 false',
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
          tip: '底部渲染函数',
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
          tip: '各种语言',
        },
        setter: [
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
        name: 'oneWay',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '展示为单向样式',
            'en-US': 'oneWay',
          },
          tip: '展示为单向样式',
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
            'en-US': 'pagination',
          },
          tip: '使用分页样式，自定义渲染列表下无效',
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
          tip: '每行数据渲染函数，该函数的入参为 dataSource 中的项，返回值为 ReactElement。或者返回一个普通对象，其中 label 字段为 ReactElement，value 字段为 title',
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
          tip: '自定义顶部多选框标题的集合',
        },
        setter: [
          {
            componentName: 'NumberSetter',
          },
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
          tip: '设置哪些项应该被选中',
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
        ],
        supportVariable: true,
      },
      {
        name: 'showSearch',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示搜索框',
            'en-US': 'showSearch',
          },
          tip: '是否显示搜索框，或可对两侧搜索框进行配置',
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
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
          tip: '是否展示全选勾选框',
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
            'en-US': 'status',
          },
          tip: '设置校验状态',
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
          tip: '显示在右侧框数据的 key 集合',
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
          tip: '标题集合，顺序从左至右',
        },
        setter: [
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
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onChange',
          description: '选项在两栏之间转移时的回调函数',
          template:
            "onChange(...args) {\n  // 选项在两栏之间转移时的回调函数\n  console.log('onChange', ...args)\n}",
        },
        {
          name: 'onScroll',
          description: '选项列表滚动时的回调函数',
          template:
            "onScroll(...args) {\n  // 选项列表滚动时的回调函数\n  console.log('onScroll', ...args)\n}",
        },
        {
          name: 'onSearch',
          description: '搜索框内容时改变时的回调函数',
          template:
            "onSearch(...args) {\n  // 搜索框内容时改变时的回调函数\n  console.log('onSearch', ...args)\n}",
        },
        {
          name: 'onSelectChange',
          description: '选中项发生改变时的回调函数',
          template:
            "onSelectChange(...args) {\n  // 选中项发生改变时的回调函数\n  console.log('onSelectChange', ...args)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: '穿梭框',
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
