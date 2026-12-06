import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (checkbox); see https://antdv.com/components/checkbox-cn
const meta = {
  componentName: 'ACheckbox',
  title: {
    type: 'i18n',
    'zh-CN': '多选框',
    'en-US': 'Checkbox',
  },
  description: {
    type: 'i18n',
    'zh-CN': '多选框。',
    'en-US': 'Checkbox component.',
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
  docUrl: 'https://antdv.com/components/checkbox-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'autofocus',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自动获取焦点',
            'en-US': 'autofocus',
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
        name: 'v-model:checked',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定当前是否选中',
            'en-US': 'v-model:checked',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指定当前是否选中',
            'en-US': 'Specifies whether the checkbox is selected.',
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
            'zh-CN': '失效状态',
            'en-US': 'Disable checkbox',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '失效状态',
            'en-US': 'Disable checkbox',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'indeterminate',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'indeterminate',
            'en-US': 'indeterminate',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置 indeterminate 状态，只负责样式控制',
            'en-US': 'indeterminate checked state of checkbox',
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
            'zh-CN': 'value',
            'en-US': 'value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '与 CheckboxGroup 组合使用时的值',
            'en-US': 'value of checkbox in CheckboxGroup',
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
        ],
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
            'zh-CN': '变化时回调函数',
            'en-US':
              'The callback function that is triggered when the state changes.',
          },
          template:
            "onChange(extParams) {\n  // The callback function that is triggered when the state changes.\n  console.log('onChange', extParams)\n}",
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
        'zh-CN': '多选框',
        'en-US': 'Checkbox',
      },
      screenshot: './screenshots/checkbox.webp',
      schema: {
        componentName: 'ACheckbox',
        props: {},
        children: '多选框',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
