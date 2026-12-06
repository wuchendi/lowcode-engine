import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (alert); see https://element.eleme.cn/#/zh-CN/component/alert
const meta = {
  componentName: 'ElAlert',
  title: {
    type: 'i18n',
    'zh-CN': '警告',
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
    'en-US': 'Notice',
  },
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/alert',
  devMode: 'proCode',
  configure: {
    props: [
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
            'en-US': 'title',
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
            'zh-CN': '主题',
            'en-US': 'Component type',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '主题',
            'en-US': 'Component type',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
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
            'zh-CN': '辅助性文字',
            'en-US': 'Descriptive text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '辅助性文字。也可通过默认 slot 传入',
            'en-US':
              'Descriptive text. Can also be passed with the default slot',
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
            'zh-CN': '是否可关闭',
            'en-US': 'If closable or not',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否可关闭',
            'en-US': 'If closable or not',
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
            'zh-CN': '文字是否居中',
            'en-US': 'center',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '文字是否居中',
            'en-US': 'Whether to center the text',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'closeText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '关闭按钮自定义文本',
            'en-US': 'Customized close button text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '关闭按钮自定义文本',
            'en-US': 'Customized close button text',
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
            'zh-CN': '是否显示图标',
            'en-US': 'showIcon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示图标',
            'en-US': 'If a type icon is displayed',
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
            'zh-CN': '选择提供的主题',
            'en-US': 'Choose theme',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选择提供的主题',
            'en-US': 'Choose theme',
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
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onClose',
          description: {
            type: 'i18n',
            'zh-CN': '关闭alert时触发的事件',
            'en-US': 'fires when alert is closed',
          },
          template:
            "onClose(extParams) {\n  // fires when alert is closed\n  console.log('onClose', extParams)\n}",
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
        'zh-CN': '警告',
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
