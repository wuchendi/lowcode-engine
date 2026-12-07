import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (input-otp); see https://element-plus.org/zh-CN/component/input-otp.html
const meta = {
  componentName: 'ElInputOtp',
  title: {
    type: 'i18n',
    'zh-CN': '一次性密码输入框 beta',
    'en-US': 'InputOtp',
  },
  description: {
    type: 'i18n',
    'zh-CN': '用于输入一次性密码',
    'en-US': 'Used to enter a one-time password (OTP).',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '表单组件',
    'en-US': 'Form',
  },
  docUrl: 'https://element-plus.org/zh-CN/component/input-otp.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'OTP字段的值',
            'en-US': 'v-model',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'OTP字段的值。由于数字不能有前导零，modelValue 仅在初始化期间允许为数字。',
            'en-US':
              'The value of the OTP fields. Since numbers must not have leading zeros, modelValue is allowed to be a number only during initialization.',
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
        name: 'length',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'OTP字段长度',
            'en-US': 'The OTP fields length',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'OTP字段长度',
            'en-US': 'The OTP fields length',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 6,
      },
      {
        name: 'validator',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义验证函数',
            'en-US': 'Custom validator function',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义验证函数',
            'en-US': 'Custom validator function',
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
            componentName: 'BoolSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'inputmode',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'inputmode',
            'en-US': 'Native inputmode attribute',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '原生 inputmode 属性',
            'en-US': 'Native inputmode attribute',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'OTP字段类型',
            'en-US': 'type',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'OTP字段类型',
            'en-US': 'The type of the OTP fields',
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
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'OTP字段的尺寸',
            'en-US': 'size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'OTP字段的尺寸',
            'en-US': 'The size of the OTP fields',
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
                title: 'default',
                value: 'default',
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
        name: 'mask',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否启用密码模式',
            'en-US': 'mask',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否启用密码模式',
            'en-US': 'Whether to enable password mode',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用OTP字段',
            'en-US': 'disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用OTP字段',
            'en-US': 'Whether the OTP fields are disabled',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'separator',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'OTP字段之间的分隔符',
            'en-US': 'separator',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'OTP字段之间的分隔符',
            'en-US': 'The separator between OTP fields',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'validateEvent',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否触发表单验证',
            'en-US': 'validateEvent',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否触发表单验证',
            'en-US': 'Whether to trigger form validation',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'readonly',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'readonly',
            'en-US': 'readonly',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '与原生输入中的 readonly 相同',
            'en-US': 'Same as readonly in native input',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'id',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '原生 id 属性',
            'en-US': 'Native id attribute',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '原生 id 属性',
            'en-US': 'Native id attribute',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'ariaLabel',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'ariaLabel',
            'en-US': 'Native aria-label attribute',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '原生 aria-label 属性',
            'en-US': 'Native aria-label attribute',
          },
        },
        setter: 'StringSetter',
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
            'zh-CN': '当输入框失去焦点后且值发生变化时触发',
            'en-US': 'Triggers when the value changes after input blur',
          },
          template:
            "onChange(...args, extParams) {\n  // Triggers when the value changes after input blur\n  console.log('onChange', ...args)\n}",
        },
        {
          name: 'onFinish',
          description: {
            type: 'i18n',
            'zh-CN': '当所有字段都已填写时触发',
            'en-US': 'Fires when all fields have been filled',
          },
          template:
            "onFinish(...args, extParams) {\n  // Fires when all fields have been filled\n  console.log('onFinish', ...args)\n}",
        },
        {
          name: 'onFocus',
          description: {
            type: 'i18n',
            'zh-CN': '输入框获得焦点时触发',
            'en-US': 'Triggers when input is focused',
          },
          template:
            "onFocus(...args, extParams) {\n  // Triggers when input is focused\n  console.log('onFocus', ...args)\n}",
        },
        {
          name: 'onBlur',
          description: {
            type: 'i18n',
            'zh-CN': '输入框失去焦点时触发',
            'en-US': 'Triggers when input is blurred',
          },
          template:
            "onBlur(...args, extParams) {\n  // Triggers when input is blurred\n  console.log('onBlur', ...args)\n}",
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
        'zh-CN': '一次性密码输入框 beta',
        'en-US': 'InputOtp',
      },
      screenshot: './screenshots/input-otp.webp',
      schema: {
        componentName: 'ElInputOtp',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
