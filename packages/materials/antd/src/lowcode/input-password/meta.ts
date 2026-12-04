import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (input); see https://ant.design/components/input-cn
const meta = {
  componentName: 'Input.Password',
  title: '输入框 Password',
  group: 'Ant Design 组件',
  category: '数据录入',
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
            'en-US': 'iconRender',
          },
          tip: '自定义切换按钮',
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
      {
        name: 'visibilityToggle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'visibilityToggle',
            'en-US': 'visibilityToggle',
          },
          tip: '是否显示切换按钮或者控制密码显隐',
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
      title: '输入框 Password',
      screenshot: './screenshots/input-password.webp',
      schema: {
        componentName: 'Input.Password',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
