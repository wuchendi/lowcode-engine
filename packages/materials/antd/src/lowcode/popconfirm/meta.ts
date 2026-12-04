import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (popconfirm); see https://ant.design/components/popconfirm-cn
const meta = {
  componentName: 'Popconfirm',
  title: '气泡确认框',
  group: 'Ant Design 组件',
  category: '反馈',
  docUrl: 'https://ant.design/components/popconfirm-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'cancelButtonProps',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'cancelButtonProps',
            'en-US': 'cancelButtonProps',
          },
          tip: 'cancel 按钮 props',
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'cancelText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '取消按钮文字',
            'en-US': 'cancelText',
          },
          tip: '取消按钮文字',
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'disabled',
            'en-US': 'disabled',
          },
          tip: '阻止点击 Popconfirm 子元素时弹出确认框',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'icon',
            'en-US': 'icon',
          },
          tip: '自定义弹出气泡 Icon 图标',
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
        name: 'okButtonProps',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'ok 按钮 props',
            'en-US': 'okButtonProps',
          },
          tip: 'ok 按钮 props',
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'okText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '确认按钮文字',
            'en-US': 'okText',
          },
          tip: '确认按钮文字',
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'okType',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '确认按钮类型',
            'en-US': 'okType',
          },
          tip: '确认按钮类型',
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'primary',
      },
      {
        name: 'showCancel',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示取消按钮',
            'en-US': 'showCancel',
          },
          tip: '是否显示取消按钮',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '确认框标题',
            'en-US': 'title',
          },
          tip: '确认框标题',
        },
        setter: [
          {
            componentName: 'FunctionSetter',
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
        name: 'description',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '确认内容的详细描述',
            'en-US': 'description',
          },
          tip: '确认内容的详细描述',
        },
        setter: [
          {
            componentName: 'FunctionSetter',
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
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onCancel',
          description: '点击取消的回调',
          template:
            "onCancel(...args) {\n  // 点击取消的回调\n  console.log('onCancel', ...args)\n}",
        },
        {
          name: 'onConfirm',
          description: '点击确认的回调',
          template:
            "onConfirm(...args) {\n  // 点击确认的回调\n  console.log('onConfirm', ...args)\n}",
        },
        {
          name: 'onPopupClick',
          description: '弹出气泡点击事件',
          template:
            "onPopupClick(...args) {\n  // 弹出气泡点击事件\n  console.log('onPopupClick', ...args)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {
      isContainer: true,
    },
  },
  snippets: [
    {
      title: '气泡确认框',
      screenshot: './screenshots/popconfirm.webp',
      schema: {
        componentName: 'Popconfirm',
        props: {
          title: '提示',
        },
        children: [
          {
            componentName: 'Button',
            props: {},
            children: '气泡确认框',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
