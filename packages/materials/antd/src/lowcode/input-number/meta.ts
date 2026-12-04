import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (input-number); see https://ant.design/components/input-number-cn
const meta = {
  componentName: 'InputNumber',
  title: '数字输入框',
  group: 'Ant Design 组件',
  category: '数据录入',
  docUrl: 'https://ant.design/components/input-number-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'allowClear',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示清除按钮',
            'en-US': 'allowClear',
          },
          tip: '是否显示清除按钮，清空后的值为 null',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'changeOnBlur',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否在失去焦点时',
            'en-US': 'changeOnBlur',
          },
          tip: '是否在失去焦点时，触发 onChange 事件（例如值超出范围时，重新限制回范围并触发事件）',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'changeOnWheel',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '允许鼠标滚轮改变数值',
            'en-US': 'changeOnWheel',
          },
          tip: '允许鼠标滚轮改变数值',
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'controls',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示增减按钮',
            'en-US': 'controls',
          },
          tip: '是否显示增减按钮，也可设置自定义箭头图标',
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
        name: 'decimalSeparator',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '小数点',
            'en-US': 'decimalSeparator',
          },
          tip: '小数点',
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'placeholder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '占位符',
            'en-US': 'placeholder',
          },
          tip: '占位符',
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'defaultValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '初始值',
            'en-US': 'defaultValue',
          },
          tip: '初始值',
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '禁用',
            'en-US': 'disabled',
          },
          tip: '禁用',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'formatter',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定输入框展示值的格式',
            'en-US': 'formatter',
          },
          tip: '指定输入框展示值的格式',
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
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
        name: 'keyboard',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否启用键盘快捷行为',
            'en-US': 'keyboard',
          },
          tip: '是否启用键盘快捷行为',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'max',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '最大值',
            'en-US': 'max',
          },
          tip: '最大值',
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'min',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '最小值',
            'en-US': 'min',
          },
          tip: '最小值',
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'parser',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'parser',
            'en-US': 'parser',
          },
          tip: '指定从 formatter 里转换回数字的方式，和 formatter 搭配使用',
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'precision',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '数值精度',
            'en-US': 'precision',
          },
          tip: '数值精度，配置 formatter 时会以 formatter 为准',
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'readOnly',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '只读',
            'en-US': 'readOnly',
          },
          tip: '只读',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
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
        name: 'prefix',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '带有前缀图标的 input',
            'en-US': 'prefix',
          },
          tip: '带有前缀图标的 input',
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
        name: 'suffix',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '带有后缀图标的 input',
            'en-US': 'suffix',
          },
          tip: '带有后缀图标的 input',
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
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框大小',
            'en-US': 'size',
          },
          tip: '输入框大小',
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
      },
      {
        name: 'step',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '每次改变步数',
            'en-US': 'step',
          },
          tip: '每次改变步数，可以为小数',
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
        defaultValue: 1,
      },
      {
        name: 'stringMode',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '字符值模式',
            'en-US': 'stringMode',
          },
          tip: '字符值模式，开启后支持高精度小数。同时 onChange 将返回 string 类型',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'mode',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '展示输入框或拨轮',
            'en-US': 'mode',
          },
          tip: '展示输入框或拨轮',
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'input',
      },
      {
        name: 'value',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前值',
            'en-US': 'value',
          },
          tip: '当前值',
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'variant',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '形态变体',
            'en-US': 'variant',
          },
          tip: '形态变体',
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'outlined',
                value: 'outlined',
              },
              {
                title: 'borderless',
                value: 'borderless',
              },
              {
                title: 'filled',
                value: 'filled',
              },
              {
                title: 'underlined',
                value: 'underlined',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'outlined',
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onChange',
          description: '变化回调',
          template:
            "onChange(...args) {\n  // 变化回调\n  console.log('onChange', ...args)\n}",
        },
        {
          name: 'onClear',
          description: '点击清除按钮时的回调',
          template:
            "onClear(...args) {\n  // 点击清除按钮时的回调\n  console.log('onClear', ...args)\n}",
        },
        {
          name: 'onPressEnter',
          description: '按下回车的回调',
          template:
            "onPressEnter(...args) {\n  // 按下回车的回调\n  console.log('onPressEnter', ...args)\n}",
        },
        {
          name: 'onStep',
          description: '点击上下箭头、键盘、滚轮的回调',
          template:
            "onStep(...args) {\n  // 点击上下箭头、键盘、滚轮的回调\n  console.log('onStep', ...args)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: '数字输入框',
      screenshot: './screenshots/input-number.webp',
      schema: {
        componentName: 'InputNumber',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
