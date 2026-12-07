import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (modal); see https://1x.antdv.com/components/modal-cn/
const meta = {
  componentName: 'AModal',
  title: {
    type: 'i18n',
    'zh-CN': '对话框',
    'en-US': 'Modal',
  },
  description: {
    type: 'i18n',
    'zh-CN': '模态对话框。',
    'en-US': 'Modal dialogs.',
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
  docUrl: 'https://1x.antdv.com/components/modal-cn/',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'afterClose',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'Modal 完全关闭后的回调',
            'en-US': 'afterClose',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Modal 完全关闭后的回调',
            'en-US':
              'Specify a function that will be called when modal is closed completely.',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'bodyStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'Modal body 样式',
            'en-US': 'bodyStyle',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Modal body 样式',
            'en-US':
              'Body style for modal body element. Such as height, padding etc.',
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
            'en-US': 'Text of the Cancel button',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'centered',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '垂直居中展示 Modal',
            'en-US': 'Centered Modal',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '垂直居中展示 Modal',
            'en-US': 'Centered Modal',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'closable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示右上角的关闭按钮',
            'en-US': 'Whether a close',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示右上角的关闭按钮',
            'en-US':
              'Whether a close (x) button is visible on top right of the modal dialog or not',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'closeIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义关闭图标',
            'en-US': 'Custom close icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义关闭图标',
            'en-US': 'custom close icon',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'antd3',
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
        name: 'confirmLoading',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '确定按钮 loading',
            'en-US': 'confirmLoading',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '确定按钮 loading',
            'en-US':
              'Whether to apply loading visual effect for OK button or not',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'destroyOnClose',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'destroyOnClose',
            'en-US': 'destroyOnClose',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '关闭时销毁 Modal 里的子元素',
            'en-US': 'Whether to unmount child components on onClose',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'footer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '底部内容',
            'en-US': 'Footer content',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '底部内容，当不需要默认底部按钮时，可以设为 :footer="null"',
            'en-US':
              'Footer content, set as :footer="null" when you don\'t need default buttons',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'forceRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '强制渲染 Modal',
            'en-US': 'Force render Modal',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '强制渲染 Modal',
            'en-US': 'Force render Modal',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'getContainer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'getContainer',
            'en-US': 'getContainer',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指定 Modal 挂载的 HTML 节点',
            'en-US': 'Return the mount node for Modal',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'keyboard',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否支持键盘 esc 关闭',
            'en-US': 'keyboard',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否支持键盘 esc 关闭',
            'en-US': 'keyboard',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'mask',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否展示遮罩',
            'en-US': 'mask',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否展示遮罩',
            'en-US': 'Whether show mask or not.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'maskClosable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '点击蒙层是否允许关闭',
            'en-US': 'maskClosable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '点击蒙层是否允许关闭',
            'en-US':
              'Whether to close the modal dialog when the mask (area outside the modal) is clicked',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'maskStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '遮罩样式',
            'en-US': 'maskStyle',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '遮罩样式',
            'en-US': "Style for modal's mask element.",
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
            'en-US': 'Text of the OK button',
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
            'en-US': 'Button type of the OK button',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'primary',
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
            'zh-CN': 'ok 按钮 props, 遵循 jsx规范',
            'en-US': 'The ok button props, follow jsx rules',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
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
            'zh-CN': 'cancel 按钮 props, 遵循 jsx规范',
            'en-US': 'The cancel button props, follow jsx rules',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标题',
            'en-US': "The modal dialog's title",
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标题',
            'en-US': "The modal dialog's title",
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '对话框是否可见',
            'en-US': 'v-model',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '对话框是否可见',
            'en-US': 'v-model',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'width',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '宽度',
            'en-US': 'width',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '宽度',
            'en-US': 'Width of the modal dialog',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
        ],
        supportVariable: true,
        defaultValue: '520',
      },
      {
        name: 'wrapClassName',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '对话框外层容器的类名',
            'en-US': 'wrapClassName',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '对话框外层容器的类名',
            'en-US': 'The class name of the container of the modal dialog',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'zIndex',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'zIndex',
            'en-US': 'zIndex',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置 Modal 的 z-index',
            'en-US': 'The z-index of the Modal',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 1000,
      },
      {
        name: 'dialogStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '可用于设置浮层的样式',
            'en-US': 'Style of floating layer',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '可用于设置浮层的样式，调整浮层位置等',
            'en-US':
              'Style of floating layer, typically used at least for adjusting the position.',
          },
        },
        setter: 'JsonSetter',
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
            'zh-CN': '点击遮罩层或右上角叉或取消按钮的回调',
            'en-US':
              'Specify a function that will be called when a user clicks mask, close button on top right or Cancel button',
          },
          template:
            "onCancel(extParams) {\n  // Specify a function that will be called when a user clicks mask, close button on top right or Cancel button\n  console.log('onCancel', extParams)\n}",
        },
        {
          name: 'onOk',
          description: {
            type: 'i18n',
            'zh-CN': '点击确定回调',
            'en-US':
              'Specify a function that will be called when a user clicks the OK button',
          },
          template:
            "onOk(extParams) {\n  // Specify a function that will be called when a user clicks the OK button\n  console.log('onOk', extParams)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {
      isContainer: true,
      isModal: true,
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '对话框',
        'en-US': 'Modal',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'AModal',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
