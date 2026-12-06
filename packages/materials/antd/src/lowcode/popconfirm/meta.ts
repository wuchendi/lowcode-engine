import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (popconfirm); see https://ant.design/components/popconfirm-cn
const meta = {
  componentName: 'Popconfirm',
  title: {
    type: 'i18n',
    'zh-CN': '气泡确认框',
    'en-US': 'Popconfirm',
  },
  description: {
    type: 'i18n',
    'zh-CN': '点击元素，弹出气泡式的确认框。',
    'en-US': 'Pop up a bubble confirmation box for an action.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '反馈',
    'en-US': 'Feedback',
  },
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
            'en-US': 'The cancel button props',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'cancel 按钮 props',
            'en-US': 'The cancel button props',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '取消按钮文字',
            'en-US': 'The text of the Cancel button',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '阻止点击 Popconfirm 子元素时弹出确认框',
            'en-US': 'Whether show popconfirm when click its childrenNode',
          },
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
            'en-US': 'Customize icon of confirmation',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义弹出气泡 Icon 图标',
            'en-US': 'Customize icon of confirmation',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'antd',
              component: 'Icon',
              nameProp: 'type',
            },
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
          {
            componentName: 'StringSetter',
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
            'en-US': 'The ok button props',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'ok 按钮 props',
            'en-US': 'The ok button props',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '确认按钮文字',
            'en-US': 'The text of the Confirm button',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '确认按钮类型',
            'en-US': 'Button type of the Confirm button',
          },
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
            'en-US': 'Show cancel button',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示取消按钮',
            'en-US': 'Show cancel button',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '确认框标题',
            'en-US': 'The title of the confirmation box',
          },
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
          tip: {
            type: 'i18n',
            'zh-CN': '确认内容的详细描述',
            'en-US': 'The description of the confirmation box title',
          },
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
          description: {
            type: 'i18n',
            'zh-CN': '点击取消的回调',
            'en-US': 'A callback of cancel',
          },
          template:
            "onCancel(...args) {\n  // A callback of cancel\n  console.log('onCancel', ...args)\n}",
        },
        {
          name: 'onConfirm',
          description: {
            type: 'i18n',
            'zh-CN': '点击确认的回调',
            'en-US': 'A callback of confirmation',
          },
          template:
            "onConfirm(...args) {\n  // A callback of confirmation\n  console.log('onConfirm', ...args)\n}",
        },
        {
          name: 'onPopupClick',
          description: {
            type: 'i18n',
            'zh-CN': '弹出气泡点击事件',
            'en-US': 'A callback of popup click',
          },
          template:
            "onPopupClick(...args) {\n  // A callback of popup click\n  console.log('onPopupClick', ...args)\n}",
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
      title: {
        type: 'i18n',
        'zh-CN': '气泡确认框',
        'en-US': 'Popconfirm',
      },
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
