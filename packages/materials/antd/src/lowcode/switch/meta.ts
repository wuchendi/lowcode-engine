import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (switch); see https://ant.design/components/switch-cn
const meta = {
  componentName: 'Switch',
  title: '开关',
  group: 'Ant Design 组件',
  category: '数据录入',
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
          tip: '指定当前是否选中',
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
          tip: '选中时的内容',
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
          tip: '初始是否选中',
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
            'en-US': 'defaultValue',
          },
          tip: 'defaultChecked 的别名',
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
            'en-US': 'disabled',
          },
          tip: '是否禁用',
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
            'en-US': 'loading',
          },
          tip: '加载中的开关',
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
          tip: '开关大小，可选值：medium small',
        },
        setter: 'StringSetter',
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
          tip: '非选中时的内容',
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
            'en-US': 'value',
          },
          tip: 'checked 的别名',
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
          description: '变化时的回调函数',
          template:
            "onChange(...args) {\n  // 变化时的回调函数\n  console.log('onChange', ...args)\n}",
        },
        {
          name: 'onClick',
          description: '点击时的回调函数',
          template:
            "onClick(...args) {\n  // 点击时的回调函数\n  console.log('onClick', ...args)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: '开关',
      screenshot: './screenshots/switch.webp',
      schema: {
        componentName: 'Switch',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
