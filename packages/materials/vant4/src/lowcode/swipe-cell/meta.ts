import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (swipe-cell); see https://vant-ui.github.io/vant/#/zh-CN/swipe-cell
const meta = {
  componentName: 'VanSwipeCell',
  title: {
    type: 'i18n',
    'zh-CN': '滑动单元格',
    'en-US': 'SwipeCell',
  },
  description: {
    type: 'i18n',
    'zh-CN': '可以左右滑动来展示操作按钮的单元格组件。',
    'en-US':
      'Used for cell components that can slide left and right to display operation buttons.',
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
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/swipe-cell',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'name',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标识符',
            'en-US': 'Identifier of SwipeCell',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '标识符，通常为一个唯一的字符串或数字，可以在事件参数中获取到',
            'en-US':
              'Identifier of SwipeCell, usually a unique string or number',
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
        name: 'leftWidth',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定左侧滑动区域宽度',
            'en-US': 'leftWidth',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指定左侧滑动区域宽度，单位为 px',
            'en-US': 'Width of the left swipe area',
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
        defaultValue: 'auto',
      },
      {
        name: 'rightWidth',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定右侧滑动区域宽度',
            'en-US': 'rightWidth',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指定右侧滑动区域宽度，单位为 px',
            'en-US': 'Width of the right swipe area',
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
        defaultValue: 'auto',
      },
      {
        name: 'threshold',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '滑动触发阈值',
            'en-US': 'Swipe threshold',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '滑动触发阈值（滑动距离与滑动区域宽度的比例）',
            'en-US': 'Swipe threshold (ratio of swipe distance to side width)',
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
        defaultValue: '0.15',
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
            componentName: 'BoolSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用滑动',
            'en-US': 'Whether to disabled swipe',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用滑动',
            'en-US': 'Whether to disabled swipe',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'stopPropagation',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否阻止滑动事件冒泡',
            'en-US': 'stopPropagation',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否阻止滑动事件冒泡',
            'en-US': 'Whether to stop touchmove event propagation',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'left',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '左侧滑动区域的内容',
            'en-US': 'left',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '左侧滑动区域的内容',
            'en-US': 'content of left scrollable area',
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
        name: 'right',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '右侧滑动区域的内容',
            'en-US': 'right',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '右侧滑动区域的内容',
            'en-US': 'content of right scrollable area',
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
            'zh-CN': '点击时触发',
            'en-US': 'Emitted when SwipeCell is clicked',
          },
          template:
            "onClick(extParams) {\n  // Emitted when SwipeCell is clicked\n  console.log('onClick', extParams)\n}",
        },
        {
          name: 'onOpen',
          description: {
            type: 'i18n',
            'zh-CN': '打开时触发',
            'en-US': 'Emitted when SwipeCell is opened',
          },
          template:
            "onOpen(extParams) {\n  // Emitted when SwipeCell is opened\n  console.log('onOpen', extParams)\n}",
        },
        {
          name: 'onClose',
          description: {
            type: 'i18n',
            'zh-CN': '关闭时触发',
            'en-US': 'Emitted when SwipeCell is closed',
          },
          template:
            "onClose(extParams) {\n  // Emitted when SwipeCell is closed\n  console.log('onClose', extParams)\n}",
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
        'zh-CN': '滑动单元格',
        'en-US': 'SwipeCell',
      },
      screenshot: './screenshots/swipe-cell.webp',
      schema: {
        componentName: 'VanSwipeCell',
        props: {},
        children: '滑动单元格',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
