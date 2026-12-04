import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (modal); see https://ant.design/components/modal-cn
const meta = {
  componentName: 'Modal',
  title: '对话框',
  group: 'Ant Design 组件',
  category: '反馈',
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
          tip: 'Modal 完全关闭后的回调',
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
            'en-US': 'centered',
          },
          tip: '垂直居中展示 Modal',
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
            'en-US': 'closable',
          },
          tip: '是否显示右上角的关闭按钮',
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
            'en-US': 'closeIcon',
          },
          tip: '自定义关闭图标。5.7.0：设置为 null 或 false 时隐藏关闭按钮',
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
        name: 'confirmLoading',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '确定按钮 loading',
            'en-US': 'confirmLoading',
          },
          tip: '确定按钮 loading',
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
          tip: '关闭时销毁 Modal 里的子元素',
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
            'en-US': 'footer',
          },
          tip: '底部内容，当不需要默认底部按钮时，可以设为 footer={null}',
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
            'en-US': 'forceRender',
          },
          tip: '强制渲染 Modal',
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
          tip: '对话框内焦点管理的配置',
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
      },
      {
        name: 'getContainer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定 Modal 挂载的节点',
            'en-US': 'getContainer',
          },
          tip: '指定 Modal 挂载的节点，但依旧为全屏展示，false 为挂载在当前位置',
        },
        setter: 'FunctionSetter',
        supportVariable: true,
        defaultValue: 'document.body',
      },
      {
        name: 'keyboard',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否支持键盘 esc 关闭',
            'en-US': 'keyboard',
          },
          tip: '是否支持键盘 esc 关闭',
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
            'en-US': 'mask',
          },
          tip: '遮罩效果',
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
            'en-US': 'modalRender',
          },
          tip: '自定义渲染对话框',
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
          tip: '确认按钮类型',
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
            'en-US': 'loading',
          },
          tip: '显示骨架屏',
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
          tip: '弹窗打开时是否锁定body滚动',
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
            'en-US': 'title',
          },
          tip: '标题',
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
          tip: '对话框是否可见',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'width',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '宽度',
            'en-US': 'width',
          },
          tip: '宽度',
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
          tip: '对话框外层容器的类名',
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
          tip: '设置 Modal 的 z-index',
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
          tip: '打开和关闭 Modal 时动画结束后的回调',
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
          description: '点击遮罩层或右上角叉或取消按钮的回调',
          template:
            "onCancel(...args) {\n  // 点击遮罩层或右上角叉或取消按钮的回调\n  console.log('onCancel', ...args)\n}",
        },
        {
          name: 'onOk',
          description: '点击确定回调',
          template:
            "onOk(...args) {\n  // 点击确定回调\n  console.log('onOk', ...args)\n}",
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
      title: '对话框',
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
