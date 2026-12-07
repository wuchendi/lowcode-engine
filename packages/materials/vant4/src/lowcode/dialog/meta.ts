import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (dialog); see https://vant-ui.github.io/vant/#/zh-CN/dialog
const meta = {
  componentName: 'VanDialog',
  title: {
    type: 'i18n',
    'zh-CN': '弹出框',
    'en-US': 'Dialog',
  },
  description: {
    type: 'i18n',
    'zh-CN':
      '弹出模态框，常用于消息提示、消息确认，或在当前页面内完成特定的交互操作。支持组件调用和函数调用两种方式。',
    'en-US':
      'A modal box pops up on the page, which is often used for message prompts, message confirmation, or to complete specific interactive operations in the current page. It supports two methods: component call and function call.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '反馈组件',
    'en-US': 'Action Components',
  },
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/dialog',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model:show',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示弹窗',
            'en-US': 'Whether to show dialog',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示弹窗',
            'en-US': 'Whether to show dialog',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标题',
            'en-US': 'Title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标题',
            'en-US': 'Title',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'width',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '弹窗宽度',
            'en-US': 'Width',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '弹窗宽度，默认单位为 px',
            'en-US': 'Width',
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
        defaultValue: '320px',
      },
      {
        name: 'message',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '文本内容',
            'en-US': 'Message',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '文本内容，支持通过 \\n 换行',
            'en-US': 'Message',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'messageAlign',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '内容水平对齐方式',
            'en-US': 'Message align',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '内容水平对齐方式，可选值为 left right justify',
            'en-US': 'Message align, can be set to left right justify',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'left',
                value: 'left',
              },
              {
                title: 'right',
                value: 'right',
              },
              {
                title: 'justify',
                value: 'justify',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'center',
      },
      {
        name: 'theme',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '样式风格',
            'en-US': 'Theme style',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '样式风格，可选值为 round-button',
            'en-US': 'Theme style, can be set to round-button',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'default',
      },
      {
        name: 'showConfirmButton',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否展示确认按钮',
            'en-US': 'showConfirmButton',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否展示确认按钮',
            'en-US': 'Whether to show confirm button',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'showCancelButton',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否展示取消按钮',
            'en-US': 'showCancelButton',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否展示取消按钮',
            'en-US': 'Whether to show cancel button',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'confirmButtonText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '确认按钮文案',
            'en-US': 'Confirm button text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '确认按钮文案',
            'en-US': 'Confirm button text',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'confirmButtonColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '确认按钮颜色',
            'en-US': 'Confirm button color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '确认按钮颜色',
            'en-US': 'Confirm button color',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: '#ee0a24',
      },
      {
        name: 'confirmButtonDisabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用确认按钮',
            'en-US': 'confirmButtonDisabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用确认按钮',
            'en-US': 'Whether to disable confirm button',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'cancelButtonText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '取消按钮文案',
            'en-US': 'Cancel button text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '取消按钮文案',
            'en-US': 'Cancel button text',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'cancelButtonColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '取消按钮颜色',
            'en-US': 'Cancel button color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '取消按钮颜色',
            'en-US': 'Cancel button color',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: 'black',
      },
      {
        name: 'cancelButtonDisabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用取消按钮',
            'en-US': 'cancelButtonDisabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用取消按钮',
            'en-US': 'Whether to disable cancel button',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'destroyOnClose',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否在关闭时销毁内容',
            'en-US': 'destroyOnClose',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在关闭时销毁内容',
            'en-US': 'Whether to destroy content when closed',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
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
            'zh-CN': '将弹窗的 z-index 层级设置为一个固定值',
            'en-US': 'Set the z-index to a fixed value',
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
      },
      {
        name: 'overlay',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否展示遮罩层',
            'en-US': 'Whether to show overlay',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否展示遮罩层',
            'en-US': 'Whether to show overlay',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'overlayClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义遮罩层类名',
            'en-US': 'Custom overlay class',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义遮罩层类名',
            'en-US': 'Custom overlay class',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'overlayStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义遮罩层样式',
            'en-US': 'Custom overlay style',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义遮罩层样式',
            'en-US': 'Custom overlay style',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'closeOnPopstate',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否在页面回退时自动关闭',
            'en-US': 'closeOnPopstate',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在页面回退时自动关闭',
            'en-US': 'Whether to close when popstate',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'closeOnClickOverlay',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否在点击遮罩层后关闭弹窗',
            'en-US': 'closeOnClickOverlay',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在点击遮罩层后关闭弹窗',
            'en-US': 'Whether to close when overlay is clicked',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'lazyRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否在显示弹层时才渲染节点',
            'en-US': 'lazyRender',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在显示弹层时才渲染节点',
            'en-US': 'Whether to lazy render util appeared',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'lockScroll',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否锁定背景滚动',
            'en-US': 'lockScroll',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否锁定背景滚动',
            'en-US': 'Whether to lock background scroll',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'allowHtml',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'allowHtml',
            'en-US': 'allowHtml',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否允许 message 内容中渲染 HTML',
            'en-US': 'Whether to allow HTML rendering in message',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'beforeClose',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '关闭前的回调函数',
            'en-US': 'Callback function before close',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '关闭前的回调函数，返回 false 可阻止关闭，支持返回 Promise',
            'en-US': 'Callback function before close',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'transition',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '动画类名',
            'en-US': 'Transition',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '动画类名，等价于 transition 的 name 属性',
            'en-US': 'Transition, equivalent to name prop of transition',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'teleport',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定挂载的节点',
            'en-US': 'teleport',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指定挂载的节点，等同于 Teleport 组件的 to 属性',
            'en-US': 'Specifies a target element where Dialog will be mounted',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'keyboardEnabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否启用键盘能力',
            'en-US': 'keyboardEnabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '是否启用键盘能力，在展示确认和取消按钮的时候，默认情况下键盘的 Enter 和 Esc 会执行 confirm 和 cancel 函数',
            'en-US':
              "Whether to enable keyboard capabilities. When displaying the confirm and cancel buttons, the keyboard's Enter and Esc will call the confirm and cancel functions by default",
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'footer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义底部按钮区域',
            'en-US': 'Custom footer',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义底部按钮区域',
            'en-US': 'Custom footer',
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
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onConfirm',
          description: {
            type: 'i18n',
            'zh-CN': '点击确认按钮时触发',
            'en-US': 'Emitted when the confirm button is clicked',
          },
          template:
            "onConfirm(extParams) {\n  // Emitted when the confirm button is clicked\n  console.log('onConfirm', extParams)\n}",
        },
        {
          name: 'onCancel',
          description: {
            type: 'i18n',
            'zh-CN': '点击取消按钮时触发',
            'en-US': 'Emitted when the cancel button is clicked',
          },
          template:
            "onCancel(extParams) {\n  // Emitted when the cancel button is clicked\n  console.log('onCancel', extParams)\n}",
        },
        {
          name: 'onOpen',
          description: {
            type: 'i18n',
            'zh-CN': '打开弹窗时触发',
            'en-US': 'Emitted when opening Dialog',
          },
          template:
            "onOpen(extParams) {\n  // Emitted when opening Dialog\n  console.log('onOpen', extParams)\n}",
        },
        {
          name: 'onClose',
          description: {
            type: 'i18n',
            'zh-CN': '关闭弹窗时触发',
            'en-US': 'Emitted when closing Dialog',
          },
          template:
            "onClose(extParams) {\n  // Emitted when closing Dialog\n  console.log('onClose', extParams)\n}",
        },
        {
          name: 'onOpened',
          description: {
            type: 'i18n',
            'zh-CN': '打开弹窗且动画结束后触发',
            'en-US': 'Emitted when Dialog is opened',
          },
          template:
            "onOpened(extParams) {\n  // Emitted when Dialog is opened\n  console.log('onOpened', extParams)\n}",
        },
        {
          name: 'onClosed',
          description: {
            type: 'i18n',
            'zh-CN': '关闭弹窗且动画结束后触发',
            'en-US': 'Emitted when Dialog is closed',
          },
          template:
            "onClosed(extParams) {\n  // Emitted when Dialog is closed\n  console.log('onClosed', extParams)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {
      isContainer: true,
      noPlaceholder: true,
      isModal: true,
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '弹出框',
        'en-US': 'Dialog',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'VanDialog',
        props: {},
        children: '弹出框',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
