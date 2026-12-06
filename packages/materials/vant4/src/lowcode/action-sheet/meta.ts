import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (action-sheet); see https://vant-ui.github.io/vant/#/zh-CN/action-sheet
const meta = {
  componentName: 'VanActionSheet',
  title: {
    type: 'i18n',
    'zh-CN': '动作面板',
    'en-US': 'ActionSheet',
  },
  description: {
    type: 'i18n',
    'zh-CN': '底部弹起的模态面板，包含与当前情境相关的多个选项。',
    'en-US':
      'The pop-up modal panel at the bottom contains multiple options related to the current situation.',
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
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/action-sheet',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model:show',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示动作面板',
            'en-US': 'Whether to show ActionSheet',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示动作面板',
            'en-US': 'Whether to show ActionSheet',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'actions',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '面板选项列表',
            'en-US': 'Options',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '面板选项列表',
            'en-US': 'Options',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: {
                componentName: 'ObjectSetter',
                initialValue: {
                  name: '选项',
                },
                props: {
                  config: {
                    items: [
                      {
                        name: 'name',
                        title: {
                          type: 'i18n',
                          'zh-CN': '名称',
                          'en-US': 'Name',
                        },
                        setter: 'StringSetter',
                        isRequired: true,
                      },
                      {
                        name: 'subname',
                        title: {
                          type: 'i18n',
                          'zh-CN': '描述',
                          'en-US': 'Description',
                        },
                        setter: 'StringSetter',
                      },
                      {
                        name: 'color',
                        title: {
                          type: 'i18n',
                          'zh-CN': '颜色',
                          'en-US': 'Color',
                        },
                        setter: 'ColorSetter',
                      },
                      {
                        name: 'icon',
                        title: {
                          type: 'i18n',
                          'zh-CN': '图标',
                          'en-US': 'Icon',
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
                      },
                      {
                        name: 'loading',
                        title: {
                          type: 'i18n',
                          'zh-CN': '是否加载中',
                          'en-US': 'Loading',
                        },
                        setter: 'BoolSetter',
                      },
                      {
                        name: 'disabled',
                        title: {
                          type: 'i18n',
                          'zh-CN': '是否禁用',
                          'en-US': 'Disabled',
                        },
                        setter: 'BoolSetter',
                      },
                    ],
                  },
                },
              },
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '顶部标题',
            'en-US': 'Title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '顶部标题',
            'en-US': 'Title',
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
            'en-US': 'Text of cancel button',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '取消按钮文字',
            'en-US': 'Text of cancel button',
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
            'zh-CN': '选项上方的描述信息',
            'en-US': 'Description above the options',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选项上方的描述信息',
            'en-US': 'Description above the options',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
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
        defaultValue: true,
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
            'zh-CN': '将面板的 z-index 层级设置为一个固定值',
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
        defaultValue: true,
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
        defaultValue: true,
      },
      {
        name: 'closeOnClickAction',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否在点击选项后关闭',
            'en-US': 'closeOnClickAction',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在点击选项后关闭',
            'en-US': 'Whether to close when an action is clicked',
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
        defaultValue: true,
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
            'en-US':
              'Specifies a target element where ActionSheet will be mounted',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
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
        name: 'cancel',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义取消按钮内容',
            'en-US': 'cancel',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义取消按钮内容',
            'en-US': 'Custom the content of cancel button',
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
        name: 'action',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义选项内容',
            'en-US': 'action',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义选项内容',
            'en-US': 'Custom the content of action',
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
          name: 'onSelect',
          description: {
            type: 'i18n',
            'zh-CN': '点击选项时触发，禁用或加载状态下不会触发',
            'en-US': 'Emitted when an option is clicked',
          },
          template:
            "onSelect(extParams) {\n  // Emitted when an option is clicked\n  console.log('onSelect', extParams)\n}",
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
            'zh-CN': '打开面板时触发',
            'en-US': 'Emitted when opening ActionSheet',
          },
          template:
            "onOpen(extParams) {\n  // Emitted when opening ActionSheet\n  console.log('onOpen', extParams)\n}",
        },
        {
          name: 'onClose',
          description: {
            type: 'i18n',
            'zh-CN': '关闭面板时触发',
            'en-US': 'Emitted when closing ActionSheet',
          },
          template:
            "onClose(extParams) {\n  // Emitted when closing ActionSheet\n  console.log('onClose', extParams)\n}",
        },
        {
          name: 'onOpened',
          description: {
            type: 'i18n',
            'zh-CN': '打开面板且动画结束后触发',
            'en-US': 'Emitted when ActionSheet is opened',
          },
          template:
            "onOpened(extParams) {\n  // Emitted when ActionSheet is opened\n  console.log('onOpened', extParams)\n}",
        },
        {
          name: 'onClosed',
          description: {
            type: 'i18n',
            'zh-CN': '关闭面板且动画结束后触发',
            'en-US': 'Emitted when ActionSheet is closed',
          },
          template:
            "onClosed(extParams) {\n  // Emitted when ActionSheet is closed\n  console.log('onClosed', extParams)\n}",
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
        'zh-CN': '动作面板',
        'en-US': 'ActionSheet',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'VanActionSheet',
        props: {},
        children: '动作面板',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
