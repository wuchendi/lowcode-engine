import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (popconfirm); see https://antdv.com/components/popconfirm-cn
const meta = {
  componentName: 'APopconfirm',
  title: {
    type: 'i18n',
    'zh-CN': '气泡确认框',
    'en-US': 'Popconfirm',
  },
  description: {
    type: 'i18n',
    'zh-CN': '点击元素，弹出气泡式的确认框。',
    'en-US': 'A simple and compact confirmation dialog of an action.',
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
  docUrl: 'https://antdv.com/components/popconfirm-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'cancelButton',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '完全自定义取消按钮',
            'en-US': 'Custom render cancel button',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '完全自定义取消按钮',
            'en-US': 'custom render cancel button',
          },
        },
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
      },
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
        setter: 'JsonSetter',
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
            'en-US': 'text of the Cancel button',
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
            'zh-CN': '点击 Popconfirm 子元素是否弹出气泡确认框',
            'en-US': 'is show popconfirm when click its childrenNode',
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
            'en-US': 'customize icon of confirmation',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'antd',
              component: 'AIcon',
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
        ],
        supportVariable: true,
      },
      {
        name: 'okButton',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '完全自定义确认按钮',
            'en-US': 'Custom render confirm button',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '完全自定义确认按钮',
            'en-US': 'custom render confirm button',
          },
        },
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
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
        setter: 'JsonSetter',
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
            'en-US': 'text of the Confirm button',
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
            'zh-CN': '确认框的描述',
            'en-US': 'title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '确认框的描述',
            'en-US': 'title of the confirmation box',
          },
        },
        setter: 'StringSetter',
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
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'v-model:open',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示',
            'en-US': 'v-model:open',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示',
            'en-US': 'v-model:open',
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
          name: 'onCancel',
          description: {
            type: 'i18n',
            'zh-CN': '点击取消的回调',
            'en-US': 'callback of cancel',
          },
          template:
            "onCancel(extParams) {\n  // callback of cancel\n  console.log('onCancel', extParams)\n}",
        },
        {
          name: 'onConfirm',
          description: {
            type: 'i18n',
            'zh-CN': '点击确认的回调',
            'en-US': 'callback of confirmation',
          },
          template:
            "onConfirm(extParams) {\n  // callback of confirmation\n  console.log('onConfirm', extParams)\n}",
        },
        {
          name: 'onOpenChange',
          description: {
            type: 'i18n',
            'zh-CN': '显示隐藏的回调',
            'en-US':
              'Callback executed when visibility of the tooltip card is changed',
          },
          template:
            "onOpenChange(extParams) {\n  // Callback executed when visibility of the tooltip card is changed\n  console.log('onOpenChange', extParams)\n}",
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
        componentName: 'APopconfirm',
        props: {
          title: '标题',
          content: '内容',
        },
        children: [
          {
            componentName: 'AButton',
            props: {},
            children: '气泡确认框',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
