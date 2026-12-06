import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (stepper); see https://vant-ui.github.io/vant/v2/#/zh-CN/stepper
const meta = {
  componentName: 'VanStepper',
  title: {
    type: 'i18n',
    'zh-CN': '步进器',
    'en-US': 'Stepper',
  },
  description: {
    type: 'i18n',
    'zh-CN':
      '步进器由增加按钮、减少按钮和输入框组成，用于在一定范围内输入、调整数字。',
    'en-US': 'Stepper',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '表单组件',
    'en-US': 'Form Components',
  },
  docUrl: 'https://vant-ui.github.io/vant/v2/#/zh-CN/stepper',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前输入的值',
            'en-US': 'Current value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前输入的值',
            'en-US': 'Current value',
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
            'en-US': 'Min value',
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
            'en-US': 'Max value',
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
        name: 'defaultValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '初始值',
            'en-US': 'Default value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '初始值，当 v-model 为空时生效',
            'en-US': 'Default value, valid when v-model is empty',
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
        name: 'step',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '步长',
            'en-US': 'Value change step',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '步长，每次点击时改变的值',
            'en-US': 'Value change step',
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
        name: 'name',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标识符',
            'en-US': 'Stepper name',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标识符，可以在change事件回调参数中获取',
            'en-US': 'Stepper name',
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
        name: 'inputWidth',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框宽度',
            'en-US': 'Input width',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框宽度，默认单位为px',
            'en-US': 'Input width',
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
        defaultValue: '32px',
      },
      {
        name: 'buttonSize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '按钮大小以及输入框高度',
            'en-US': 'Button size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '按钮大小以及输入框高度，默认单位为px',
            'en-US': 'Button size',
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
        defaultValue: '28px',
      },
      {
        name: 'decimalLength',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '固定显示的小数位数',
            'en-US': 'Decimal length',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '固定显示的小数位数',
            'en-US': 'Decimal length',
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
        name: 'theme',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '样式风格',
            'en-US': 'Theme',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '样式风格，可选值为 round',
            'en-US': 'Theme, can be set to round',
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
            'zh-CN': '输入框占位提示文字',
            'en-US': 'Input placeholder',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框占位提示文字',
            'en-US': 'Input placeholder',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'integer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否只允许输入整数',
            'en-US': 'integer',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否只允许输入整数',
            'en-US': 'Whether to allow only integers',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用步进器',
            'en-US': 'disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用步进器',
            'en-US': 'Whether to disable value change',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'disablePlus',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用增加按钮',
            'en-US': 'disablePlus',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用增加按钮',
            'en-US': 'Whether to disable plus button',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'disableMinus',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用减少按钮',
            'en-US': 'disableMinus',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用减少按钮',
            'en-US': 'Whether to disable minus button',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'disableInput',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用输入框',
            'en-US': 'Whether to disable input',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用输入框',
            'en-US': 'Whether to disable input',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'asyncChange',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否开启异步变更',
            'en-US': 'asyncChange',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否开启异步变更，开启后需要手动控制输入值',
            'en-US': 'Whether to enable async change',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'showPlus',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示增加按钮',
            'en-US': 'showPlus',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示增加按钮',
            'en-US': 'Whether to show plus button',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'showMinus',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示减少按钮',
            'en-US': 'showMinus',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示减少按钮',
            'en-US': 'Whether to show minus button',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'showInput',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示输入框',
            'en-US': 'Whether to show input',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示输入框',
            'en-US': 'Whether to show input',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'longPress',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否开启长按手势',
            'en-US': 'longPress',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否开启长按手势',
            'en-US': 'Whether to allow long press',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'allowEmpty',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否允许输入的值为空',
            'en-US': 'allowEmpty',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否允许输入的值为空',
            'en-US': 'Whether to allow the input to be empty',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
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
            'zh-CN': '当绑定值变化时触发的事件',
            'en-US': 'Emitted when value changed',
          },
          template:
            "onChange(extParams) {\n  // Emitted when value changed\n  console.log('onChange', extParams)\n}",
        },
        {
          name: 'onOverlimit',
          description: {
            type: 'i18n',
            'zh-CN': '点击不可用的按钮时触发',
            'en-US': 'Emitted when a disabled button is clicked',
          },
          template:
            "onOverlimit(extParams) {\n  // Emitted when a disabled button is clicked\n  console.log('onOverlimit', extParams)\n}",
        },
        {
          name: 'onPlus',
          description: {
            type: 'i18n',
            'zh-CN': '点击增加按钮时触发',
            'en-US': 'Emitted when the plus button is clicked',
          },
          template:
            "onPlus(extParams) {\n  // Emitted when the plus button is clicked\n  console.log('onPlus', extParams)\n}",
        },
        {
          name: 'onMinus',
          description: {
            type: 'i18n',
            'zh-CN': '点击减少按钮时触发',
            'en-US': 'Emitted when the minus button is clicked',
          },
          template:
            "onMinus(extParams) {\n  // Emitted when the minus button is clicked\n  console.log('onMinus', extParams)\n}",
        },
        {
          name: 'onFocus',
          description: {
            type: 'i18n',
            'zh-CN': '输入框聚焦时触发',
            'en-US': 'Emitted when the input is focused',
          },
          template:
            "onFocus(extParams) {\n  // Emitted when the input is focused\n  console.log('onFocus', extParams)\n}",
        },
        {
          name: 'onBlur',
          description: {
            type: 'i18n',
            'zh-CN': '输入框失焦时触发',
            'en-US': 'Emitted when the input is blurred',
          },
          template:
            "onBlur(extParams) {\n  // Emitted when the input is blurred\n  console.log('onBlur', extParams)\n}",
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
        'zh-CN': '步进器',
        'en-US': 'Stepper',
      },
      screenshot: './screenshots/stepper.webp',
      schema: {
        componentName: 'VanStepper',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
