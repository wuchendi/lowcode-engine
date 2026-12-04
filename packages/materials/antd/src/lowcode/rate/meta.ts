import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (rate); see https://ant.design/components/rate-cn
const meta = {
  componentName: 'Rate',
  title: '评分',
  group: 'Ant Design 组件',
  category: '数据录入',
  docUrl: 'https://ant.design/components/rate-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'allowClear',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否允许再次点击后清除',
            'en-US': 'allowClear',
          },
          tip: '是否允许再次点击后清除',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'allowHalf',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否允许半选',
            'en-US': 'allowHalf',
          },
          tip: '是否允许半选',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'character',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义字符',
            'en-US': 'character',
          },
          tip: '自定义字符',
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
        name: 'count',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'star 总数',
            'en-US': 'count',
          },
          tip: 'star 总数',
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 5,
      },
      {
        name: 'defaultValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '默认值',
            'en-US': 'defaultValue',
          },
          tip: '默认值',
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '只读',
            'en-US': 'disabled',
          },
          tip: '只读，无法进行交互',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'keyboard',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '支持使用键盘操作',
            'en-US': 'keyboard',
          },
          tip: '支持使用键盘操作',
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
            'zh-CN': '星星尺寸',
            'en-US': 'size',
          },
          tip: '星星尺寸',
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'small',
                value: 'small',
              },
              {
                title: 'medium',
                value: 'medium',
              },
              {
                title: 'large',
                value: 'large',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'medium',
      },
      {
        name: 'tooltips',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义每项的提示信息',
            'en-US': 'tooltips',
          },
          tip: '自定义每项的提示信息',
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
        name: 'value',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前数',
            'en-US': 'value',
          },
          tip: '当前数，受控值',
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onBlur',
          description: '失去焦点时的回调',
          template:
            "onBlur(...args) {\n  // 失去焦点时的回调\n  console.log('onBlur', ...args)\n}",
        },
        {
          name: 'onChange',
          description: '选择时的回调',
          template:
            "onChange(...args) {\n  // 选择时的回调\n  console.log('onChange', ...args)\n}",
        },
        {
          name: 'onFocus',
          description: '获取焦点时的回调',
          template:
            "onFocus(...args) {\n  // 获取焦点时的回调\n  console.log('onFocus', ...args)\n}",
        },
        {
          name: 'onHoverChange',
          description: '鼠标经过时数值变化的回调',
          template:
            "onHoverChange(...args) {\n  // 鼠标经过时数值变化的回调\n  console.log('onHoverChange', ...args)\n}",
        },
        {
          name: 'onKeyDown',
          description: '按键回调',
          template:
            "onKeyDown(...args) {\n  // 按键回调\n  console.log('onKeyDown', ...args)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: '评分',
      screenshot: './screenshots/rate.webp',
      schema: {
        componentName: 'Rate',
        props: {
          defaultValue: 3,
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
