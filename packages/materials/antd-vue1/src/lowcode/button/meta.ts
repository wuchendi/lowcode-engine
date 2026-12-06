import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (button); see https://1x.antdv.com/components/button-cn/
const meta = {
  componentName: 'AButton',
  title: {
    type: 'i18n',
    'zh-CN': '按钮',
    'en-US': 'Button',
  },
  description: {
    type: 'i18n',
    'zh-CN': '按钮用于开始一个即时操作。',
    'en-US': 'To trigger an operation.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '通用',
    'en-US': 'General',
  },
  docUrl: 'https://1x.antdv.com/components/button-cn/',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '按钮失效状态',
            'en-US': 'Disabled state of button',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '按钮失效状态',
            'en-US': 'disabled state of button',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'ghost',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '幽灵属性',
            'en-US': 'ghost',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '幽灵属性，使按钮背景透明',
            'en-US':
              'make background transparent and invert text and border colors, added in 2.7',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'htmlType',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'htmlType',
            'en-US': 'htmlType',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置 button 原生的 type 值，可选值请参考 HTML 标准',
            'en-US': 'set the original html type of button, see: MDN',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'button',
      },
      {
        name: 'icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '按钮的图标类型',
            'en-US': 'The icon of button',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置按钮的图标类型',
            'en-US': 'set the icon of button, see: Icon component',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'antd3',
            },
          },
          {
            componentName: 'StringSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'loading',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '按钮载入状态',
            'en-US': 'loading',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置按钮载入状态',
            'en-US': 'set the loading status of button',
          },
        },
        setter: [
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'shape',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '按钮形状',
            'en-US': 'shape',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置按钮形状，可选值为 circle、 round 或者不设',
            'en-US': 'can be set to circle, round or omitted',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'circle',
                value: 'circle',
              },
              {
                title: 'round',
                value: 'round',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '按钮大小',
            'en-US': 'size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置按钮大小，可选值为 small large 或者不设',
            'en-US': 'can be set to small large or omitted',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'small',
                value: 'small',
              },
              {
                title: 'large',
                value: 'large',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'default',
      },
      {
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '按钮类型',
            'en-US': 'type',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '设置按钮类型，可选值为 primary dashed danger link 或者不设',
            'en-US':
              'can be set to primary ghost dashed danger link or omitted (meaning default)',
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
                title: 'dashed',
                value: 'dashed',
              },
              {
                title: 'danger',
                value: 'danger',
              },
              {
                title: 'link',
                value: 'link',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'default',
      },
      {
        name: 'block',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'block',
            'en-US': 'block',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '将按钮宽度调整为其父宽度的选项',
            'en-US': 'option to fit button width to its parent width',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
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
            'zh-CN': '点击按钮时的回调',
            'en-US': 'set the handler to handle click event',
          },
          template:
            "onClick(extParams) {\n  // set the handler to handle click event\n  console.log('onClick', extParams)\n}",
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
        'zh-CN': '按钮',
        'en-US': 'Button',
      },
      screenshot: './screenshots/button.webp',
      schema: {
        componentName: 'AButton',
        props: {},
        children: '按钮',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
