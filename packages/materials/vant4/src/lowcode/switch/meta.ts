import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (switch); see https://vant-ui.github.io/vant/#/zh-CN/switch
const meta = {
  componentName: 'VanSwitch',
  title: {
    type: 'i18n',
    'zh-CN': '开关',
    'en-US': 'Switch',
  },
  description: {
    type: 'i18n',
    'zh-CN': '用于在打开和关闭状态之间进行切换。',
    'en-US': 'Used to switch between open and closed states.',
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
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/switch',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '开关选中状态',
            'en-US': 'Check status of Switch',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '开关选中状态',
            'en-US': 'Check status of Switch',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'loading',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否为加载状态',
            'en-US': 'loading',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否为加载状态',
            'en-US': 'Whether to show loading icon',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否为禁用状态',
            'en-US': 'Whether to disable switch',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否为禁用状态',
            'en-US': 'Whether to disable switch',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '开关按钮的尺寸',
            'en-US': 'Size of switch button',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '开关按钮的尺寸，默认单位为 px',
            'en-US': 'Size of switch button',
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
        defaultValue: '26px',
      },
      {
        name: 'activeColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '打开时的背景色',
            'en-US': 'Background color when active',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '打开时的背景色',
            'en-US': 'Background color when active',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: '#1989fa',
      },
      {
        name: 'inactiveColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '关闭时的背景色',
            'en-US': 'Background color when inactive',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '关闭时的背景色',
            'en-US': 'Background color when inactive',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
      },
      {
        name: 'activeValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '打开时对应的值',
            'en-US': 'Value when active',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '打开时对应的值',
            'en-US': 'Value when active',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'inactiveValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '关闭时对应的值',
            'en-US': 'Value when inactive',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '关闭时对应的值',
            'en-US': 'Value when inactive',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'node',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义按钮的内容',
            'en-US': 'node',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义按钮的内容',
            'en-US': 'Custom the content of node',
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
        name: 'background',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义开关的背景内容',
            'en-US': 'background',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义开关的背景内容',
            'en-US': 'Custom the background of switch',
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
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '开关状态切换时触发',
            'en-US': 'Emitted when check status changed',
          },
          template:
            "onChange(extParams) {\n  // Emitted when check status changed\n  console.log('onChange', extParams)\n}",
        },
        {
          name: 'onClick',
          description: {
            type: 'i18n',
            'zh-CN': '点击时触发',
            'en-US': 'Emitted when component is clicked',
          },
          template:
            "onClick(extParams) {\n  // Emitted when component is clicked\n  console.log('onClick', extParams)\n}",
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
        'zh-CN': '开关',
        'en-US': 'Switch',
      },
      screenshot: './screenshots/switch.webp',
      schema: {
        componentName: 'VanSwitch',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
