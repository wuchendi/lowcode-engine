import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (password-input); see https://vant-ui.github.io/vant/v2/#/zh-CN/password-input
const meta = {
  componentName: 'VanPasswordInput',
  title: {
    type: 'i18n',
    'zh-CN': '密码输入框',
    'en-US': 'PasswordInput',
  },
  description: {
    type: 'i18n',
    'zh-CN':
      '带网格的输入框组件，可以用于输入密码、短信验证码等场景，通常与数字键盘组件配合使用。',
    'en-US':
      'The PasswordInput component is usually used with NumberKeyboard Component.',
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
  docUrl: 'https://vant-ui.github.io/vant/v2/#/zh-CN/password-input',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'value',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '密码值',
            'en-US': 'Password value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '密码值',
            'en-US': 'Password value',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'info',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框下方文字提示',
            'en-US': 'Bottom info',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框下方文字提示',
            'en-US': 'Bottom info',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'errorInfo',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框下方错误提示',
            'en-US': 'Bottom error info',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框下方错误提示',
            'en-US': 'Bottom error info',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'length',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '密码最大长度',
            'en-US': 'Maxlength of password',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '密码最大长度',
            'en-US': 'Maxlength of password',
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
        defaultValue: '6',
      },
      {
        name: 'gutter',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框格子之间的间距',
            'en-US': 'Gutter of input',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框格子之间的间距，如 20px 2em，默认单位为px',
            'en-US': 'Gutter of input',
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
        defaultValue: '0',
      },
      {
        name: 'mask',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否隐藏密码内容',
            'en-US': 'Whether to mask value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否隐藏密码内容',
            'en-US': 'Whether to mask value',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'focused',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否已聚焦',
            'en-US': 'focused',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否已聚焦，聚焦时会显示光标',
            'en-US': 'Whether to show focused cursor',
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
          name: 'onFocus',
          description: {
            type: 'i18n',
            'zh-CN': '输入框聚焦时触发',
            'en-US': 'Emitted when input is focused',
          },
          template:
            "onFocus(extParams) {\n  // Emitted when input is focused\n  console.log('onFocus', extParams)\n}",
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
        'zh-CN': '密码输入框',
        'en-US': 'PasswordInput',
      },
      screenshot: './screenshots/password-input.webp',
      schema: {
        componentName: 'VanPasswordInput',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
