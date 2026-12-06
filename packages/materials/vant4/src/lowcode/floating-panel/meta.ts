import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (floating-panel); see https://vant-ui.github.io/vant/#/zh-CN/floating-panel
const meta = {
  componentName: 'VanFloatingPanel',
  title: {
    type: 'i18n',
    'zh-CN': '浮动面板',
    'en-US': 'FloatingPanel',
  },
  description: {
    type: 'i18n',
    'zh-CN':
      '浮动在页面底部的面板，可以上下拖动来浏览内容，常用于提供额外的功能或信息。请升级 vant 到 >= 4.5.0 版本来使用该组件。',
    'en-US':
      'A panel that floats at the bottom of a page, which can be dragged up and down to browse content, often used to provide additional functionality or information. Please upgrade vant to >= v4.5.0 before using this component.',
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
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/floating-panel',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model:height',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前面板的显示高度',
            'en-US': 'v-model:height',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前面板的显示高度',
            'en-US': 'The current display height of the panel',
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
        name: 'anchors',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义锚点',
            'en-US': 'Custom anchors',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置自定义锚点, 单位 px',
            'en-US': 'Setting custom anchors, unit px',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: 'NumberSetter',
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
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
        name: 'magnetic',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否启用磁力吸附到锚点',
            'en-US': 'magnetic',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '是否启用磁力吸附到锚点。禁用后面板可在锚点边界范围内任意位置停留',
            'en-US':
              'Whether to enable magnetic adsorption to anchors. When disabled, panel can stop at any position within the anchor boundaries',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'contentDraggable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '允许拖拽内容容器',
            'en-US': 'Allow dragging content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '允许拖拽内容容器',
            'en-US': 'Allow dragging content',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'draggable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否允许拖拽面板',
            'en-US': 'draggable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否允许拖拽面板。禁用后头部拖拽栏会被隐藏',
            'en-US':
              'Whether to allow dragging the panel. When disabled, the header drag bar will be hidden',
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
            'zh-CN': '当不拖拽时',
            'en-US': 'When not dragging',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当不拖拽时，是否锁定背景滚动',
            'en-US': 'When not dragging, Whether to lock background scroll',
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
        defaultValue: true,
      },
      {
        name: 'header',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义面板标头',
            'en-US': 'Custom panel header',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义面板标头',
            'en-US': 'Custom panel header',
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
          name: 'onHeightChange',
          description: {
            type: 'i18n',
            'zh-CN': '面板显示高度改变且结束拖动后触发',
            'en-US':
              'Emitted when panel height is changed and the dragging is finished',
          },
          template:
            "onHeightChange(extParams) {\n  // Emitted when panel height is changed and the dragging is finished\n  console.log('onHeightChange', extParams)\n}",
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
        'zh-CN': '浮动面板',
        'en-US': 'FloatingPanel',
      },
      screenshot: './screenshots/floating-panel.webp',
      schema: {
        componentName: 'VanFloatingPanel',
        props: {},
        children: '浮动面板',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
