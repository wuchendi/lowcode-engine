import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (switch); see https://ant.design/components/switch-cn
const meta = {
  componentName: 'Switch',
  title: {
    type: 'i18n',
    'zh-CN': '开关',
    'en-US': 'Switch',
  },
  description: {
    type: 'i18n',
    'zh-CN': '使用开关切换两种状态之间。',
    'en-US': 'Used to toggle between two states.',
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
  docUrl: 'https://ant.design/components/switch-cn',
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
            'en-US': 'Determine whether the Switch is checked',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'checkedChildren',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选中时的内容',
            'en-US': 'checkedChildren',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选中时的内容',
            'en-US': 'The content to be shown when the state is checked',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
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
        name: 'defaultChecked',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '初始是否选中',
            'en-US': 'defaultChecked',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '初始是否选中',
            'en-US': 'Whether to set the initial state',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'defaultValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'defaultValue',
            'en-US': 'Alias for defaultChecked',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'defaultChecked 的别名',
            'en-US': 'Alias for defaultChecked',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用',
            'en-US': 'Disable switch',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用',
            'en-US': 'Disable switch',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'loading',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '加载中的开关',
            'en-US': 'Loading state of switch',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '加载中的开关',
            'en-US': 'Loading state of switch',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '开关大小',
            'en-US': 'size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '开关大小，可选值：medium small',
            'en-US': 'The size of the Switch, options: medium small',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'medium',
                value: 'medium',
              },
              {
                title: 'small',
                value: 'small',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'medium',
      },
      {
        name: 'unCheckedChildren',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '非选中时的内容',
            'en-US': 'unCheckedChildren',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '非选中时的内容',
            'en-US': 'The content to be shown when the state is unchecked',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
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
        name: 'value',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'checked 的别名',
            'en-US': 'Alias for checked',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'checked 的别名',
            'en-US': 'Alias for checked',
          },
        },
        setter: 'BoolSetter',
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
            'zh-CN': '变化时的回调函数',
            'en-US': 'Trigger when the checked state is changing',
          },
          template:
            "onChange(...args) {\n  // Trigger when the checked state is changing\n  console.log('onChange', ...args)\n}",
        },
        {
          name: 'onClick',
          description: {
            type: 'i18n',
            'zh-CN': '点击时的回调函数',
            'en-US': 'Trigger when clicked',
          },
          template:
            "onClick(...args) {\n  // Trigger when clicked\n  console.log('onClick', ...args)\n}",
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
        'zh-CN': '开关',
        'en-US': 'Switch',
      },
      screenshot: './screenshots/switch.webp',
      schema: {
        componentName: 'Switch',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
