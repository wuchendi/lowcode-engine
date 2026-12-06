import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (input); see https://1x.antdv.com/components/input-cn/
const meta = {
  componentName: 'AInputPassword',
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
  docUrl: 'https://1x.antdv.com/components/input-cn/',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'visibilityToggle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示切换按钮',
            'en-US': 'Whether show toggle button',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示切换按钮',
            'en-US': 'Whether show toggle button',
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
        'zh-CN': '输入框 Password',
        'en-US': 'Input Password',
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
