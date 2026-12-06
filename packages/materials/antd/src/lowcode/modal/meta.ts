import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (modal); see https://ant.design/components/modal-cn
const meta = {
  componentName: 'Modal',
  title: {
    type: 'i18n',
    'zh-CN': '对话框',
    'en-US': 'Modal',
  },
  description: {
    type: 'i18n',
    'zh-CN': '展示一个对话框，提供标题、内容区、操作区。',
    'en-US':
      'Display a modal dialog box, providing a title, content area, and action buttons.',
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
  docUrl: 'https://ant.design/components/modal-cn',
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
              'Specify a function that will be called when modal is closed completely',
          },
        },
        setter: 'FunctionSetter',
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
            'en-US': 'Text of the Cancel button',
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
              'Whether a close (x) button is visible on top right or not',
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
            'zh-CN':
              '自定义关闭图标。5.7.0：设置为 null 或 false 时隐藏关闭按钮',
            'en-US':
              'Custom close icon. 5.7.0: close button will be hidden when setting to null or false',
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
        defaultValue: false,
      },
      {
        name: 'destroyOnHidden',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'destroyOnHidden',
            'en-US': 'destroyOnHidden',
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
            'zh-CN': '底部内容，当不需要默认底部按钮时，可以设为 footer={null}',
            'en-US':
              "Footer content, set as footer={null} when you don't need default buttons",
          },
        },
        setter: [
          {
            componentName: 'JsonSetter',
          },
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
        name: 'focusable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '对话框内焦点管理的配置',
            'en-US': 'focusable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '对话框内焦点管理的配置',
            'en-US': 'Configuration for focus management in the Modal',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'getContainer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定 Modal 挂载的节点',
            'en-US': 'getContainer',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '指定 Modal 挂载的节点，但依旧为全屏展示，false 为挂载在当前位置',
            'en-US':
              'The mounted node for Modal but still display at fullscreen',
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
            'en-US': 'Whether support press esc to close',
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
            'zh-CN': '遮罩效果',
            'en-US': 'Mask effect',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '遮罩效果',
            'en-US': 'Mask effect',
          },
        },
        setter: [
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'modalRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义渲染对话框',
            'en-US': 'Custom modal content render',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义渲染对话框',
            'en-US': 'Custom modal content render',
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
            'en-US': 'Text of the OK button',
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
        name: 'loading',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '显示骨架屏',
            'en-US': 'Show the skeleton',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '显示骨架屏',
            'en-US': 'Show the skeleton',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'scrollLock',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'scrollLock',
            'en-US': 'scrollLock',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '弹窗打开时是否锁定body滚动',
            'en-US': 'Whether to lock body scroll when modal opens',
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
            'zh-CN': '标题',
            'en-US': "The modal dialog's title",
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标题',
            'en-US': "The modal dialog's title",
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
        name: 'open',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '对话框是否可见',
            'en-US': 'open',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '对话框是否可见',
            'en-US': 'Whether the modal dialog is visible or not',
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
        defaultValue: 520,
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
        name: 'afterOpenChange',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'afterOpenChange',
            'en-US': 'afterOpenChange',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '打开和关闭 Modal 时动画结束后的回调',
            'en-US':
              'Callback when the animation ends when Modal is turned on and off',
          },
        },
        setter: [
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'FunctionSetter',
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
            'zh-CN': '点击遮罩层或右上角叉或取消按钮的回调',
            'en-US':
              'Specify a function that will be called when a user clicks mask, close button on top right or Cancel button',
          },
          template:
            "onCancel(...args) {\n  // Specify a function that will be called when a user clicks mask, close button on top right or Cancel button\n  console.log('onCancel', ...args)\n}",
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
            "onOk(...args) {\n  // Specify a function that will be called when a user clicks the OK button\n  console.log('onOk', ...args)\n}",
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
        componentName: 'Modal',
        props: {
          title: '对话框',
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
