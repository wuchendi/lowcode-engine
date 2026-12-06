import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (radio); see https://1x.antdv.com/components/radio-cn/
const meta = {
  componentName: 'ARadio',
  title: {
    type: 'i18n',
    'zh-CN': '单选框',
    'en-US': 'Radio',
  },
  description: {
    type: 'i18n',
    'zh-CN': '单选框。',
    'en-US': 'Radio.',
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
  docUrl: 'https://1x.antdv.com/components/radio-cn/',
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
            'en-US': 'Specifies whether the radio is selected.',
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
              'Specifies the initial state: whether or not the radio is selected.',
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
    component: {},
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '单选框',
        'en-US': 'Radio',
      },
      screenshot: './screenshots/radio.webp',
      schema: {
        componentName: 'ARadio',
        props: {},
        children: '单选框',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
