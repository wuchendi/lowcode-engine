import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (notify); see https://vant-ui.github.io/vant/v2/#/zh-CN/notify
const meta = {
  componentName: 'VanNotify',
  title: {
    type: 'i18n',
    'zh-CN': '消息通知',
    'en-US': 'Notify',
  },
  description: {
    type: 'i18n',
    'zh-CN': '在页面顶部展示消息提示，支持函数调用和组件调用两种方式。',
    'en-US': 'Notify',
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
  docUrl: 'https://vant-ui.github.io/vant/v2/#/zh-CN/notify',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否展示通知',
            'en-US': 'v-model',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否展示通知',
            'en-US': 'Whether to show the notify',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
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
        setter: 'ColorSetter',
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
          name: 'onOpened',
          description: {
            type: 'i18n',
            'zh-CN': '完全展示后的回调函数',
            'en-US': 'Callback function after opened',
          },
          template:
            "onOpened(extParams) {\n  // Callback function after opened\n  console.log('onOpened', extParams)\n}",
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
      ],
      loop: true,
      condition: true,
    },
    component: {
      isContainer: true,
      noPlaceholder: true,
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '消息通知',
        'en-US': 'Notify',
      },
      screenshot: './screenshots/notify.webp',
      schema: {
        componentName: 'VanNotify',
        props: {
          'v-model': true,
          type: 'primary',
        },
        children: '消息提示',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
