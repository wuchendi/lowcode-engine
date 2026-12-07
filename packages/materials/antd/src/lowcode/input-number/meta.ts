import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (input-number); see https://ant.design/components/input-number-cn
const meta = {
  componentName: 'InputNumber',
  title: {
    type: 'i18n',
    'zh-CN': '数字输入框',
    'en-US': 'InputNumber',
  },
  description: {
    type: 'i18n',
    'zh-CN': '通过鼠标或键盘，输入范围内的数值。',
    'en-US': 'Enter a number within certain range with the mouse or keyboard.',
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
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示清除按钮，清空后的值为 null',
            'en-US': 'Whether to show a clear button (cleared value: null)',
          },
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
            'en-US': 'Trigger onChange when blur',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '是否在失去焦点时，触发 onChange 事件（例如值超出范围时，重新限制回范围并触发事件）',
            'en-US':
              'Trigger onChange when blur. e.g. reset value in range by blur',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '允许鼠标滚轮改变数值',
            'en-US': 'Allows control with mouse wheel',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示增减按钮，也可设置自定义箭头图标',
            'en-US': 'Whether to show +- controls, or set custom arrow icons',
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
        name: 'decimalSeparator',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '小数点',
            'en-US': 'Decimal separator',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '小数点',
            'en-US': 'Decimal separator',
          },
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
            'en-US': 'Placeholder',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '占位符',
            'en-US': 'Placeholder',
          },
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
            'en-US': 'The initial value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '初始值',
            'en-US': 'The initial value',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '禁用',
            'en-US': 'If the input is disabled',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '指定输入框展示值的格式',
            'en-US': 'Specifies the format of the value presented',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '是否启用键盘快捷行为',
            'en-US': 'If keyboard behavior is enabled',
          },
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
            'en-US': 'The max value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '最大值',
            'en-US': 'The max value',
          },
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
            'en-US': 'The min value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '最小值',
            'en-US': 'The min value',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN':
              '指定从 formatter 里转换回数字的方式，和 formatter 搭配使用',
            'en-US': 'Specifies the value extracted from formatter',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '数值精度，配置 formatter 时会以 formatter 为准',
            'en-US':
              'The precision of input value. Will use formatter when config of formatter',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '只读',
            'en-US': 'If the input is readonly',
          },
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
        name: 'prefix',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '带有前缀图标的 input',
            'en-US': 'prefix',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '带有前缀图标的 input',
            'en-US': 'The prefix icon for the Input',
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
        name: 'suffix',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '带有后缀图标的 input',
            'en-US': 'suffix',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '带有后缀图标的 input',
            'en-US': 'The suffix icon for the Input',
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
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框大小',
            'en-US': 'size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框大小',
            'en-US': 'The height of input box',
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
      },
      {
        name: 'step',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '每次改变步数',
            'en-US': 'step',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '每次改变步数，可以为小数',
            'en-US':
              'The number to which the current value is increased or decreased. It can be an integer or decimal',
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
          tip: {
            type: 'i18n',
            'zh-CN':
              '字符值模式，开启后支持高精度小数。同时 onChange 将返回 string 类型',
            'en-US':
              'Set value as string to support high precision decimals. Will return string value by onChange',
          },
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
            'en-US': 'Show input or spinner',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '展示输入框或拨轮',
            'en-US': 'Show input or spinner',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'input',
                value: 'input',
              },
              {
                title: 'spinner',
                value: 'spinner',
              },
            ],
          },
        },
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
          tip: {
            type: 'i18n',
            'zh-CN': '当前值',
            'en-US': 'The current value of the component',
          },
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
            'en-US': 'Variants of Input',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '形态变体',
            'en-US': 'Variants of Input',
          },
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
          description: {
            type: 'i18n',
            'zh-CN': '变化回调',
            'en-US': 'The callback triggered when the value is changed',
          },
          template:
            "onChange(...args) {\n  // The callback triggered when the value is changed\n  console.log('onChange', ...args)\n}",
        },
        {
          name: 'onClear',
          description: {
            type: 'i18n',
            'zh-CN': '点击清除按钮时的回调',
            'en-US': 'Called when the clear button is activated',
          },
          template:
            "onClear(...args) {\n  // Called when the clear button is activated\n  console.log('onClear', ...args)\n}",
        },
        {
          name: 'onPressEnter',
          description: {
            type: 'i18n',
            'zh-CN': '按下回车的回调',
            'en-US':
              'The callback function that is triggered when Enter key is pressed',
          },
          template:
            "onPressEnter(...args) {\n  // The callback function that is triggered when Enter key is pressed\n  console.log('onPressEnter', ...args)\n}",
        },
        {
          name: 'onStep',
          description: {
            type: 'i18n',
            'zh-CN': '点击上下箭头、键盘、滚轮的回调',
            'en-US':
              'The callback function that is triggered when click up or down buttons / Keyboard / Wheel',
          },
          template:
            "onStep(...args) {\n  // The callback function that is triggered when click up or down buttons / Keyboard / Wheel\n  console.log('onStep', ...args)\n}",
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
        'zh-CN': '数字输入框',
        'en-US': 'InputNumber',
      },
      screenshot: './screenshots/input-number.webp',
      schema: {
        componentName: 'InputNumber',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
