import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (radio); see https://ant.design/components/radio-cn
const meta = {
  componentName: 'Radio.Button',
  title: {
    type: 'i18n',
    'zh-CN': '单选框 Button',
    'en-US': 'Radio Button',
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
          tip: {
            type: 'i18n',
            'zh-CN': '指定当前是否选中',
            'en-US': 'Specifies whether the radio is selected',
          },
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
            'en-US': 'Specifies the initial state',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '初始是否选中',
            'en-US':
              'Specifies the initial state: whether or not the radio is selected',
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
            'zh-CN': '禁用 Radio',
            'en-US': 'Disable radio',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '禁用 Radio',
            'en-US': 'Disable radio',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '根据 value 进行比较，判断是否选中',
            'en-US':
              'According to value for comparison, to determine whether the selected',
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
    component: {
      nestingRule: {
        parentWhitelist: ['Radio', 'Radio.Group'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '单选框 Button',
        'en-US': 'Radio Button',
      },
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
