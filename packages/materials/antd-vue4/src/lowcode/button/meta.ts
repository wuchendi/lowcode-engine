import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (button); see https://antdv.com/components/button-cn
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
  docUrl: 'https://antdv.com/components/button-cn',
  devMode: 'proCode',
  configure: {
    props: [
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
      {
        name: 'danger',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '危险按钮',
            'en-US': 'danger',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置危险按钮',
            'en-US': 'set the danger status of button',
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
              'make background transparent and invert text and border colors',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'href',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '点击跳转的地址',
            'en-US': 'href',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '点击跳转的地址，指定此属性 button 的行为和 a 链接一致',
            'en-US': 'redirect url of link button',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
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
              library: 'antd',
              component: 'AIcon',
              nameProp: 'type',
            },
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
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
            'zh-CN': '设置按钮形状',
            'en-US': 'Can be set button shape',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'default',
                value: 'default',
              },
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
        defaultValue: 'default',
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '按钮大小',
            'en-US': 'The size of button',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置按钮大小',
            'en-US': 'set the size of button',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'large',
                value: 'large',
              },
              {
                title: 'middle',
                value: 'middle',
              },
              {
                title: 'small',
                value: 'small',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'middle',
      },
      {
        name: 'target',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'target',
            'en-US': 'target',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '相当于 a 链接的 target 属性，href 存在时生效',
            'en-US':
              'same as target attribute of a, works when href is specified',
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
            'zh-CN': '按钮类型',
            'en-US': 'type',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置按钮类型',
            'en-US': 'can be set button type',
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
                title: 'ghost',
                value: 'ghost',
              },
              {
                title: 'dashed',
                value: 'dashed',
              },
              {
                title: 'link',
                value: 'link',
              },
              {
                title: 'text',
                value: 'text',
              },
              {
                title: 'default',
                value: 'default',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'default',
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
