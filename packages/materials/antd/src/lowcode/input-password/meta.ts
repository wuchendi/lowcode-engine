import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (input); see https://ant.design/components/input-cn
const meta = {
  componentName: 'Input.Password',
  title: {
    type: 'i18n',
    'zh-CN': '输入框 Password',
    'en-US': 'Input Password',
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
  docUrl: 'https://ant.design/components/input-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'iconRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义切换按钮',
            'en-US': 'Custom toggle button',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义切换按钮',
            'en-US': 'Custom toggle button',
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
      {
        name: 'visibilityToggle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'visibilityToggle',
            'en-US': 'visibilityToggle',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示切换按钮或者控制密码显隐',
            'en-US': 'Whether show toggle button or control password visible',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'placeholder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'placeholder',
            'en-US': 'placeholder',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '输入框 Password',
        'en-US': 'Input Password',
      },
      screenshot: './screenshots/input-password.webp',
      schema: {
        componentName: 'Input.Password',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
