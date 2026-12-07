import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (input-number); see https://1x.antdv.com/components/input-number-cn/
const meta = {
  componentName: 'AInputNumber',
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
  docUrl: 'https://1x.antdv.com/components/input-number-cn/',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'autoFocus',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自动获取焦点',
            'en-US': 'autoFocus',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自动获取焦点',
            'en-US': 'get focus when component mounted',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'defaultValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '初始值',
            'en-US': 'Initial value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '初始值',
            'en-US': 'initial value',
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
            'en-US': 'Disable the input',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '禁用',
            'en-US': 'disable the input',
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
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'max',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '最大值',
            'en-US': 'Max value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '最大值',
            'en-US': 'max value',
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
            'en-US': 'Min value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '最小值',
            'en-US': 'min value',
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
            'en-US': 'Precision of input value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '数值精度',
            'en-US': 'precision of input value',
          },
        },
        setter: 'NumberSetter',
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
            'en-US': 'decimal separator',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框大小',
            'en-US': 'Height of input box',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框大小',
            'en-US': 'height of input box',
          },
        },
        setter: 'StringSetter',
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
              'The number to which the current value is increased or decreased. It can be an integer or decimal.',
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
        defaultValue: '1',
      },
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前值',
            'en-US': 'Current value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前值',
            'en-US': 'current value',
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
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '变化回调',
            'en-US': 'The callback triggered when the value is changed.',
          },
          template:
            "onChange(extParams) {\n  // The callback triggered when the value is changed.\n  console.log('onChange', extParams)\n}",
        },
        {
          name: 'onPressEnter',
          description: {
            type: 'i18n',
            'zh-CN': '按下回车的回调',
            'en-US':
              'The callback function that is triggered when Enter key is pressed.',
          },
          template:
            "onPressEnter(extParams) {\n  // The callback function that is triggered when Enter key is pressed.\n  console.log('onPressEnter', extParams)\n}",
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
        componentName: 'AInputNumber',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
