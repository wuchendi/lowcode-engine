import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (number-keyboard); see https://vant-ui.github.io/vant/#/zh-CN/number-keyboard
const meta = {
  componentName: 'VanNumberKeyboard',
  title: {
    type: 'i18n',
    'zh-CN': '数字键盘',
    'en-US': 'NumberKeyboard',
  },
  description: {
    type: 'i18n',
    'zh-CN': '虚拟数字键盘，可以配合密码输入框组件或自定义的输入框组件使用。',
    'en-US':
      'The NumberKeyboard component can be used with PasswordInput component or custom input box components.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '表单组件',
    'en-US': 'Form Components',
  },
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/number-keyboard',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前输入值',
            'en-US': 'Current value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前输入值',
            'en-US': 'Current value',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'show',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示键盘',
            'en-US': 'Whether to show keyboard',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示键盘',
            'en-US': 'Whether to show keyboard',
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
            'zh-CN': '键盘标题',
            'en-US': 'Keyboard title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '键盘标题',
            'en-US': 'Keyboard title',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'theme',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '样式风格',
            'en-US': 'Keyboard theme',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '样式风格，可选值为 custom',
            'en-US': 'Keyboard theme, can be set to custom',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'default',
      },
      {
        name: 'maxlength',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入值最大长度',
            'en-US': 'Value maxlength',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入值最大长度',
            'en-US': 'Value maxlength',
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
        defaultValue: 'Infinity',
      },
      {
        name: 'transition',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否开启过场动画',
            'en-US': 'transition',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否开启过场动画',
            'en-US': 'Whether to show transition animation',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'zIndex',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '键盘 z-index 层级',
            'en-US': 'Keyboard z-index',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '键盘 z-index 层级',
            'en-US': 'Keyboard z-index',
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
        defaultValue: '100',
      },
      {
        name: 'extraKey',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '底部额外按键的内容',
            'en-US': 'extraKey',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '底部额外按键的内容',
            'en-US': 'Content of bottom left key',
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
        name: 'closeButtonText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '关闭按钮文字',
            'en-US': 'Close button text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '关闭按钮文字，空则不展示',
            'en-US': 'Close button text',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'deleteButtonText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '删除按钮文字',
            'en-US': 'Delete button text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '删除按钮文字，空则展示删除图标',
            'en-US': 'Delete button text',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'closeButtonLoading',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'closeButtonLoading',
            'en-US': 'closeButtonLoading',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '是否将关闭按钮设置为加载中状态，仅在 theme="custom" 时有效',
            'en-US': 'Whether to show loading close button in custom theme',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'showDeleteKey',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否展示删除图标',
            'en-US': 'showDeleteKey',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否展示删除图标',
            'en-US': 'Whether to show delete button',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'blurOnClose',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'blurOnClose',
            'en-US': 'blurOnClose',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在点击关闭按钮时触发 blur 事件',
            'en-US': 'Whether to emit blur event when clicking close button',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'hideOnClickOutside',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否在点击外部时收起键盘',
            'en-US': 'hideOnClickOutside',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在点击外部时收起键盘',
            'en-US': 'Whether to hide keyboard when outside is clicked',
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
              'Specifies a target element where NumberKeyboard will be mounted',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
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
        name: 'randomKeyOrder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否将通过随机顺序展示按键',
            'en-US': 'randomKeyOrder',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否将通过随机顺序展示按键',
            'en-US': 'Whether to shuffle the order of keys',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'delete',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义删除按键内容',
            'en-US': 'Custom delete key content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义删除按键内容',
            'en-US': 'Custom delete key content',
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
        name: 'extra-key',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义左下角按键内容',
            'en-US': 'Custom extra key content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义左下角按键内容',
            'en-US': 'Custom extra key content',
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
        name: 'title-left',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义标题栏左侧内容',
            'en-US': 'Custom title left content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义标题栏左侧内容',
            'en-US': 'Custom title left content',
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
          name: 'onInput',
          description: {
            type: 'i18n',
            'zh-CN': '点击按键时触发',
            'en-US': 'Emitted when a key is pressed',
          },
          template:
            "onInput(extParams) {\n  // Emitted when a key is pressed\n  console.log('onInput', extParams)\n}",
        },
        {
          name: 'onDelete',
          description: {
            type: 'i18n',
            'zh-CN': '点击删除键时触发',
            'en-US': 'Emitted when the delete key is pressed',
          },
          template:
            "onDelete(extParams) {\n  // Emitted when the delete key is pressed\n  console.log('onDelete', extParams)\n}",
        },
        {
          name: 'onClose',
          description: {
            type: 'i18n',
            'zh-CN': '点击关闭按钮时触发',
            'en-US': 'Emitted when the close button is clicked',
          },
          template:
            "onClose(extParams) {\n  // Emitted when the close button is clicked\n  console.log('onClose', extParams)\n}",
        },
        {
          name: 'onBlur',
          description: {
            type: 'i18n',
            'zh-CN': '点击关闭按钮或非键盘区域时触发',
            'en-US':
              'Emitted when the close button is clicked or the keyboard is blurred',
          },
          template:
            "onBlur(extParams) {\n  // Emitted when the close button is clicked or the keyboard is blurred\n  console.log('onBlur', extParams)\n}",
        },
        {
          name: 'onShow',
          description: {
            type: 'i18n',
            'zh-CN': '键盘完全弹出时触发',
            'en-US': 'Emitted when keyboard is fully displayed',
          },
          template:
            "onShow(extParams) {\n  // Emitted when keyboard is fully displayed\n  console.log('onShow', extParams)\n}",
        },
        {
          name: 'onHide',
          description: {
            type: 'i18n',
            'zh-CN': '键盘完全收起时触发',
            'en-US': 'Emitted when keyboard is fully hidden',
          },
          template:
            "onHide(extParams) {\n  // Emitted when keyboard is fully hidden\n  console.log('onHide', extParams)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '数字键盘',
        'en-US': 'NumberKeyboard',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'VanNumberKeyboard',
        props: {
          title: '数字键盘',
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
