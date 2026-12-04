import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (radio); see https://ant.design/components/radio-cn
const meta = {
  componentName: 'Radio.Button',
  title: '单选框 Button',
  group: 'Ant Design 组件',
  category: '数据录入',
  docUrl: 'https://ant.design/components/radio-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'checked',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定当前是否选中',
            'en-US': 'checked',
          },
          tip: '指定当前是否选中',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'defaultChecked',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '初始是否选中',
            'en-US': 'defaultChecked',
          },
          tip: '初始是否选中',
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
            'zh-CN': '禁用 Radio',
            'en-US': 'disabled',
          },
          tip: '禁用 Radio',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'value',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '根据 value 进行比较',
            'en-US': 'value',
          },
          tip: '根据 value 进行比较，判断是否选中',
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
    component: {
      nestingRule: {
        parentWhitelist: ['Radio', 'Radio.Group'],
      },
    },
  },
  snippets: [
    {
      title: '单选框 Button',
      screenshot: './screenshots/radio-button.webp',
      schema: {
        componentName: 'Radio.Button',
        props: {},
        children: '单选框',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
