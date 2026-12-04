import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (table); see https://ant.design/components/table-cn
const meta = {
  componentName: 'Table',
  title: '表格',
  group: 'Ant Design 组件',
  category: '数据展示',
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
          tip: '是否展示外边框和列边框',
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
          tip: '统一列配置，仅在单列未声明同名属性时生效',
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
            'en-US': 'columns',
          },
          tip: '表格列的配置描述，具体项见下表',
        },
        setter: 'JsonSetter',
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
          tip: '覆盖默认的 table 元素，包括通过 ExpandIcon 自定义行展开和全部展开图标',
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
          tip: '数据数组',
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
            'en-US': 'expandable',
          },
          tip: '配置展开属性',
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
            'en-US': 'footer',
          },
          tip: '表格尾部',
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
          tip: '设置表格内各类浮层的渲染节点，如筛选菜单',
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
            'en-US': 'loading',
          },
          tip: '页面是否加载中',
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
          tip: '默认文案设置，目前包括排序、过滤、空数据文案',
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
            'en-US': 'pagination',
          },
          tip: '分页器，参考配置项或 pagination 文档，设为 false 时不展示和进行分页',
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
            'en-US': 'rowClassName',
          },
          tip: '表格行的类名',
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
            'en-US': 'rowKey',
          },
          tip: '表格行 key 的取值，可以是字符串或一个函数',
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
            'en-US': 'rowSelection',
          },
          tip: '表格行是否可选择，配置项',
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
            'en-US': 'rowHoverable',
          },
          tip: '表格行是否开启 hover 交互',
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
          tip: '表格是否可滚动，也可以指定滚动区域的宽、高，配置项',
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
          tip: '是否显示表头',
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
          tip: '表头是否显示下一次排序的 tooltip 提示。当参数类型为对象时，将被设置为 Tooltip 的属性',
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
            'en-US': 'size',
          },
          tip: '表格大小',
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
            'en-US': 'sortDirections',
          },
          tip: '支持的排序方式，取值为 ascend descend',
        },
        setter: 'JsonSetter',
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
          tip: '设置粘性头部和滚动条',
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
          {
            componentName: 'FunctionSetter',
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
            'en-US': 'summary',
          },
          tip: '总结栏',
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
          tip: '表格元素的 table-layout 属性，设为 fixed 表示内容不会影响列的布局',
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
            'en-US': 'title',
          },
          tip: '表格标题',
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
            'en-US': 'virtual',
          },
          tip: '支持虚拟列表',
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
          description: '分页、排序、筛选变化时触发',
          template:
            "onChange(...args) {\n  // 分页、排序、筛选变化时触发\n  console.log('onChange', ...args)\n}",
        },
        {
          name: 'onHeaderRow',
          description: '设置头部行属性',
          template:
            "onHeaderRow(...args) {\n  // 设置头部行属性\n  console.log('onHeaderRow', ...args)\n}",
        },
        {
          name: 'onRow',
          description: '设置行属性',
          template:
            "onRow(...args) {\n  // 设置行属性\n  console.log('onRow', ...args)\n}",
        },
        {
          name: 'onScroll',
          description: '表单内容滚动时触发（虚拟滚动下只有垂直滚动会触发事件）',
          template:
            "onScroll(...args) {\n  // 表单内容滚动时触发（虚拟滚动下只有垂直滚动会触发事件）\n  console.log('onScroll', ...args)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: '表格',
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
