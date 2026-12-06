import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (alert); see https://element-plus.org/zh-CN/component/alert.html
const meta = {
  componentName: 'ElAlert',
  title: {
    type: 'i18n',
    'zh-CN': '提示',
    'en-US': 'Alert',
  },
  description: {
    type: 'i18n',
    'zh-CN': '用于页面中展示重要的提示信息。',
    'en-US': 'Displays important alert messages.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '反馈组件',
    'en-US': 'Feedback',
  },
  docUrl: 'https://element-plus.org/zh-CN/component/alert.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'title',
            'en-US': 'Alert title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'alert title.',
            'en-US': 'alert title.',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'type',
            'en-US': 'Alert type',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'alert type.',
            'en-US': 'alert type.',
          },
        },
        setter: {
          componentName: 'SelectSetter',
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
              {
                title: 'info',
                value: 'info',
              },
              {
                title: 'error',
                value: 'error',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'info',
      },
      {
        name: 'description',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'description',
            'en-US': 'Descriptive text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'descriptive text.',
            'en-US': 'descriptive text.',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'closable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'closable',
            'en-US': 'closable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'whether alert can be dismissed.',
            'en-US': 'whether alert can be dismissed.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'center',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'center',
            'en-US': 'center',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'whether content is placed in the center.',
            'en-US': 'whether content is placed in the center.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'closeText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'closeText',
            'en-US': 'Customized close button text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'customized close button text.',
            'en-US': 'customized close button text.',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'showIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'showIcon',
            'en-US': 'showIcon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'whether a type icon is displayed.',
            'en-US': 'whether a type icon is displayed.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'effect',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'effect',
            'en-US': 'Theme style',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'theme style.',
            'en-US': 'theme style.',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'light',
                value: 'light',
              },
              {
                title: 'dark',
                value: 'dark',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'light',
      },
      {
        name: 'icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'icon',
            'en-US': 'icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'content of the alert icon.',
            'en-US': 'content of the alert icon.',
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
          name: 'onClose',
          description: {
            type: 'i18n',
            'zh-CN': '关闭 Alert 时触发的事件',
            'en-US': 'trigger when alert is closed.',
          },
          template:
            "onClose(...args, extParams) {\n  // trigger when alert is closed.\n  console.log('onClose', ...args)\n}",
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
        'zh-CN': '提示',
        'en-US': 'Alert',
      },
      screenshot: './screenshots/alert.webp',
      schema: {
        componentName: 'ElAlert',
        props: {
          title: '提示信息',
          type: 'info',
        },
        children: '说明文字',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
