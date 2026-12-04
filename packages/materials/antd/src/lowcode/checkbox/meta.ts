import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (checkbox); see https://ant.design/components/checkbox-cn
const meta = {
  componentName: 'Checkbox',
  title: '多选框',
  group: 'Ant Design 组件',
  category: '数据录入',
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
            'zh-CN': '失效状态',
            'en-US': 'disabled',
          },
          tip: '失效状态',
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
          tip: '设置 indeterminate 状态，只负责样式控制',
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
          description: '变化时的回调函数',
          template:
            "onChange(...args) {\n  // 变化时的回调函数\n  console.log('onChange', ...args)\n}",
        },
        {
          name: 'onBlur',
          description: '失去焦点时的回调',
          template:
            "onBlur(...args) {\n  // 失去焦点时的回调\n  console.log('onBlur', ...args)\n}",
        },
        {
          name: 'onFocus',
          description: '获得焦点时的回调',
          template:
            "onFocus(...args) {\n  // 获得焦点时的回调\n  console.log('onFocus', ...args)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: '多选框',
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
