import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (popup); see https://vant-ui.github.io/vant/#/zh-CN/popup
const meta = {
  componentName: 'VanPopup',
  title: {
    type: 'i18n',
    'zh-CN': '弹出层',
    'en-US': 'Popup',
  },
  description: {
    type: 'i18n',
    'zh-CN':
      '弹出层容器，用于展示弹窗、信息提示等内容，支持多个弹出层叠加展示。',
    'en-US':
      'Used to display pop-up windows, information prompts, etc., and supports multiple pop-up layers to display.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '基础组件',
    'en-US': 'Basic Components',
  },
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/popup',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model:show',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示弹出层',
            'en-US': 'Whether to show popup',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示弹出层',
            'en-US': 'Whether to show popup',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'overlay',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示遮罩层',
            'en-US': 'Whether to show overlay',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示遮罩层',
            'en-US': 'Whether to show overlay',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'position',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '弹出位置',
            'en-US': 'position',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '弹出位置，可选值为 top bottom right left',
            'en-US': 'Can be set to top bottom right left',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'top',
                value: 'top',
              },
              {
                title: 'bottom',
                value: 'bottom',
              },
              {
                title: 'right',
                value: 'right',
              },
              {
                title: 'left',
                value: 'left',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'center',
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
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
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
        name: 'overlayProps',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '遮罩层属性',
            'en-US': 'Overlay props',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '遮罩层属性，参考 Overlay 组件',
            'en-US': 'Overlay props, see Overlay component',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'duration',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '动画时长',
            'en-US': 'Transition duration',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '动画时长，单位秒，设置为 0 可以禁用动画',
            'en-US': 'Transition duration, unit second',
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
        defaultValue: '0.3',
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
        name: 'round',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示圆角',
            'en-US': 'round',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示圆角',
            'en-US': 'Whether to show round corner',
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
        defaultValue: false,
      },
      {
        name: 'closeOnClickOverlay',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否在点击遮罩层后关闭',
            'en-US': 'closeOnClickOverlay',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在点击遮罩层后关闭',
            'en-US': 'Whether to close when overlay is clicked',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'closeable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示关闭图标',
            'en-US': 'closeable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示关闭图标',
            'en-US': 'Whether to show close icon',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'closeIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '关闭图标名称或图片链接',
            'en-US': 'Close icon name',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '关闭图标名称或图片链接，等同于 Icon 组件的 name 属性',
            'en-US': 'Close icon name',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'vant',
            },
          },
          {
            componentName: 'StringSetter',
          },
        ],
        supportVariable: true,
        defaultValue: 'cross',
      },
      {
        name: 'closeIconPosition',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '关闭图标位置',
            'en-US': 'Close Icon Position',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '关闭图标位置，可选值为 top-leftbottom-left bottom-right',
            'en-US':
              'Close Icon Position, can be set to top-left bottom-left bottom-right',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'top-left',
                value: 'top-left',
              },
              {
                title: 'bottom-left',
                value: 'bottom-left',
              },
              {
                title: 'bottom-right',
                value: 'bottom-right',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'top-right',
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
        name: 'iconPrefix',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图标类名前缀',
            'en-US': 'Icon className prefix',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图标类名前缀，等同于 Icon 组件的 class-prefix 属性',
            'en-US': 'Icon className prefix',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'van-icon',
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
        name: 'transitionAppear',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否在初始渲染时启用过渡动画',
            'en-US': 'transitionAppear',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在初始渲染时启用过渡动画',
            'en-US': 'Whether to apply transition on initial render',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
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
            'en-US': 'Specifies a target element where Popup will be mounted',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'safeAreaInsetTop',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否开启顶部安全区适配',
            'en-US': 'safeAreaInsetTop',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否开启顶部安全区适配',
            'en-US': 'Whether to enable top safe area adaptation',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'safeAreaInsetBottom',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否开启底部安全区适配',
            'en-US': 'safeAreaInsetBottom',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否开启底部安全区适配',
            'en-US': 'Whether to enable bottom safe area adaptation',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'overlay-content',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '遮罩层的内容',
            'en-US': 'Content of Popup overlay',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '遮罩层的内容',
            'en-US': 'Content of Popup overlay',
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
          name: 'onClick',
          description: {
            type: 'i18n',
            'zh-CN': '点击弹出层时触发',
            'en-US': 'Emitted when Popup is clicked',
          },
          template:
            "onClick(extParams) {\n  // Emitted when Popup is clicked\n  console.log('onClick', extParams)\n}",
        },
        {
          name: 'onClickOverlay',
          description: {
            type: 'i18n',
            'zh-CN': '点击遮罩层时触发',
            'en-US': 'Emitted when overlay is clicked',
          },
          template:
            "onClickOverlay(extParams) {\n  // Emitted when overlay is clicked\n  console.log('onClickOverlay', extParams)\n}",
        },
        {
          name: 'onClickCloseIcon',
          description: {
            type: 'i18n',
            'zh-CN': '点击关闭图标时触发',
            'en-US': 'Emitted when close icon is clicked',
          },
          template:
            "onClickCloseIcon(extParams) {\n  // Emitted when close icon is clicked\n  console.log('onClickCloseIcon', extParams)\n}",
        },
        {
          name: 'onOpen',
          description: {
            type: 'i18n',
            'zh-CN': '打开弹出层时立即触发',
            'en-US': 'Emitted immediately when Popup is opened',
          },
          template:
            "onOpen(extParams) {\n  // Emitted immediately when Popup is opened\n  console.log('onOpen', extParams)\n}",
        },
        {
          name: 'onClose',
          description: {
            type: 'i18n',
            'zh-CN': '关闭弹出层时立即触发',
            'en-US': 'Emitted immediately when Popup is closed',
          },
          template:
            "onClose(extParams) {\n  // Emitted immediately when Popup is closed\n  console.log('onClose', extParams)\n}",
        },
        {
          name: 'onOpened',
          description: {
            type: 'i18n',
            'zh-CN': '打开弹出层且动画结束后触发',
            'en-US': 'Emitted when Popup is opened and the animation ends',
          },
          template:
            "onOpened(extParams) {\n  // Emitted when Popup is opened and the animation ends\n  console.log('onOpened', extParams)\n}",
        },
        {
          name: 'onClosed',
          description: {
            type: 'i18n',
            'zh-CN': '关闭弹出层且动画结束后触发',
            'en-US': 'Emitted when Popup is closed and the animation ends',
          },
          template:
            "onClosed(extParams) {\n  // Emitted when Popup is closed and the animation ends\n  console.log('onClosed', extParams)\n}",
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
        'zh-CN': '弹出层',
        'en-US': 'Popup',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'VanPopup',
        props: {},
        children: '弹出层',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
