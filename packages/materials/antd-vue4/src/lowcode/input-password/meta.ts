import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (input); see https://antdv.com/components/input-cn
const meta = {
  componentName: 'AInputPassword',
  title: {
    type: 'i18n',
    'zh-CN': '输入框 InputPassword',
    'en-US': 'Input InputPassword',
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
  docUrl: 'https://antdv.com/components/input-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model:visible',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '密码是否可见',
            'en-US': 'Password visibility',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '密码是否可见',
            'en-US': 'password visibility',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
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
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
        supportVariable: true,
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
        'zh-CN': '输入框 InputPassword',
        'en-US': 'Input InputPassword',
      },
      screenshot: './screenshots/input-password.webp',
      schema: {
        componentName: 'AInputPassword',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
