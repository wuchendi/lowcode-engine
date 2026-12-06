import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (notify); see https://vant-ui.github.io/vant/#/zh-CN/notify
const meta = {
  componentName: 'VanNotify',
  title: {
    type: 'i18n',
    'zh-CN': '消息通知',
    'en-US': 'Notify',
  },
  description: {
    type: 'i18n',
    'zh-CN': '在页面顶部展示消息提示，支持组件调用和函数调用两种方式。',
    'en-US':
      'The display message prompt is at the top of the page, and supports two methods: component call and function call.',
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
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/notify',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model:show',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示通知',
            'en-US': 'Whether to show notify',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示通知',
            'en-US': 'Whether to show notify',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '类型',
            'en-US': 'type',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '类型，可选值为 primary success warning',
            'en-US': 'Can be set to primary success warning',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'primary',
                value: 'primary',
              },
              {
                title: 'success',
                value: 'success',
              },
              {
                title: 'warning',
                value: 'warning',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'danger',
      },
      {
        name: 'message',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '展示文案',
            'en-US': 'Message',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '展示文案，支持通过\\n换行',
            'en-US': 'Message',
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
            'zh-CN': '将组件的 z-index 层级设置为一个固定值',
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
        name: 'position',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '弹出位置',
            'en-US': 'Position',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '弹出位置，可选值为 bottom',
            'en-US': 'Position, can be set to bottom',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'top',
      },
      {
        name: 'color',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '字体颜色',
            'en-US': 'Message color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '字体颜色',
            'en-US': 'Message color',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: 'white',
      },
      {
        name: 'background',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '背景颜色',
            'en-US': 'Background color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '背景颜色',
            'en-US': 'Background color',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'className',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义类名',
            'en-US': 'Custom className',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义类名',
            'en-US': 'Custom className',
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
            'en-US': 'Specifies a target element where Notify will be mounted',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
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
            'zh-CN': '点击时的回调函数',
            'en-US': 'Callback function after click',
          },
          template:
            "onClick(extParams) {\n  // Callback function after click\n  console.log('onClick', extParams)\n}",
        },
        {
          name: 'onClose',
          description: {
            type: 'i18n',
            'zh-CN': '关闭时的回调函数',
            'en-US': 'Callback function after close',
          },
          template:
            "onClose(extParams) {\n  // Callback function after close\n  console.log('onClose', extParams)\n}",
        },
        {
          name: 'onOpened',
          description: {
            type: 'i18n',
            'zh-CN': '完全展示后的回调函数',
            'en-US': 'Callback function after opened',
          },
          template:
            "onOpened(extParams) {\n  // Callback function after opened\n  console.log('onOpened', extParams)\n}",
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
        'zh-CN': '消息通知',
        'en-US': 'Notify',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'VanNotify',
        props: {},
        children: '消息通知',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
