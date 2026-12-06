import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (rate); see https://ant.design/components/rate-cn
const meta = {
  componentName: 'Rate',
  title: {
    type: 'i18n',
    'zh-CN': '评分',
    'en-US': 'Rate',
  },
  description: {
    type: 'i18n',
    'zh-CN': '用于对事物进行评分操作。',
    'en-US': 'Used for rating operation on something.',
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
          tip: {
            type: 'i18n',
            'zh-CN': '是否允许再次点击后清除',
            'en-US': 'Whether to allow clear when click again',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '是否允许半选',
            'en-US': 'Whether to allow semi selection',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '自定义字符',
            'en-US': 'The custom character of rate',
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
        name: 'count',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'star 总数',
            'en-US': 'Star count',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'star 总数',
            'en-US': 'Star count',
          },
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
            'en-US': 'The default value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '默认值',
            'en-US': 'The default value',
          },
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
            'en-US': 'If read only',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '只读，无法进行交互',
            'en-US': 'If read only, unable to interact',
          },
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
            'en-US': 'Support keyboard operation',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '支持使用键盘操作',
            'en-US': 'Support keyboard operation',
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
            'zh-CN': '星星尺寸',
            'en-US': 'Star size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '星星尺寸',
            'en-US': 'Star size',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '自定义每项的提示信息',
            'en-US': 'Customize tooltip by each character',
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
        name: 'value',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前数',
            'en-US': 'The current value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前数，受控值',
            'en-US': 'The current value',
          },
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
          description: {
            type: 'i18n',
            'zh-CN': '失去焦点时的回调',
            'en-US': 'Callback when component lose focus',
          },
          template:
            "onBlur(...args) {\n  // Callback when component lose focus\n  console.log('onBlur', ...args)\n}",
        },
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '选择时的回调',
            'en-US': 'Callback when select value',
          },
          template:
            "onChange(...args) {\n  // Callback when select value\n  console.log('onChange', ...args)\n}",
        },
        {
          name: 'onFocus',
          description: {
            type: 'i18n',
            'zh-CN': '获取焦点时的回调',
            'en-US': 'Callback when component get focus',
          },
          template:
            "onFocus(...args) {\n  // Callback when component get focus\n  console.log('onFocus', ...args)\n}",
        },
        {
          name: 'onHoverChange',
          description: {
            type: 'i18n',
            'zh-CN': '鼠标经过时数值变化的回调',
            'en-US': 'Callback when hover item',
          },
          template:
            "onHoverChange(...args) {\n  // Callback when hover item\n  console.log('onHoverChange', ...args)\n}",
        },
        {
          name: 'onKeyDown',
          description: {
            type: 'i18n',
            'zh-CN': '按键回调',
            'en-US': 'Callback when keydown on component',
          },
          template:
            "onKeyDown(...args) {\n  // Callback when keydown on component\n  console.log('onKeyDown', ...args)\n}",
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
        'zh-CN': '评分',
        'en-US': 'Rate',
      },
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
