import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (radio); see https://1x.antdv.com/components/radio-cn/
const meta = {
  componentName: 'ARadioButton',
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
  docUrl: 'https://1x.antdv.com/components/radio-cn/',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用',
            'en-US': 'Disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用',
            'en-US': 'Disabled',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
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
      events: [
        {
          name: 'onClick',
          description: {
            type: 'i18n',
            'zh-CN': '点击时触发',
            'en-US': 'Triggered on click',
          },
          template:
            "onClick(event, extParams) {\n  console.log('onClick', event)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {
      nestingRule: {
        parentWhitelist: ['ARadioGroup'],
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
        componentName: 'ARadioButton',
        props: {
          value: 'c',
        },
        children: '选项三',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
