import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (checkbox); see https://ant.design/components/checkbox-cn
const meta = {
  componentName: 'Checkbox',
  title: {
    type: 'i18n',
    'zh-CN': '多选框',
    'en-US': 'Checkbox',
  },
  description: {
    type: 'i18n',
    'zh-CN': '收集用户的多项选择。',
    'en-US': "Collect user's choices.",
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
  docUrl: 'https://ant.design/components/checkbox-cn',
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
            'en-US': 'Specifies whether the checkbox is selected',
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
              'Specifies the initial state: whether or not the checkbox is selected',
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
            'en-US': 'If disable checkbox',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '失效状态',
            'en-US': 'If disable checkbox',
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
            'en-US': 'The indeterminate checked state of checkbox',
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
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '变化时的回调函数',
            'en-US':
              'The callback function that is triggered when the state changes',
          },
          template:
            "onChange(...args) {\n  // The callback function that is triggered when the state changes\n  console.log('onChange', ...args)\n}",
        },
        {
          name: 'onBlur',
          description: {
            type: 'i18n',
            'zh-CN': '失去焦点时的回调',
            'en-US': 'Called when leaving the component',
          },
          template:
            "onBlur(...args) {\n  // Called when leaving the component\n  console.log('onBlur', ...args)\n}",
        },
        {
          name: 'onFocus',
          description: {
            type: 'i18n',
            'zh-CN': '获得焦点时的回调',
            'en-US': 'Called when entering the component',
          },
          template:
            "onFocus(...args) {\n  // Called when entering the component\n  console.log('onFocus', ...args)\n}",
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
        componentName: 'Checkbox',
        props: {},
        children: '多选框',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
