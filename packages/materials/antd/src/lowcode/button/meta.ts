import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (button); see https://ant.design/components/button-cn
const meta = {
  componentName: 'Button',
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
  docUrl: 'https://ant.design/components/button-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'autoInsertSpace',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'autoInsertSpace',
            'en-US': 'autoInsertSpace',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '我们默认提供两个汉字之间的空格，可以设置 autoInsertSpace 为 false 关闭',
            'en-US':
              'We add a space between two Chinese characters by default, which removed by setting autoInsertSpace to false.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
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
            'en-US': 'Option to fit button width to its parent width',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'color',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '按钮的颜色',
            'en-US': 'Button color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置按钮的颜色',
            'en-US': 'Set button color',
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
                title: 'primary',
                value: 'primary',
              },
              {
                title: 'danger',
                value: 'danger',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'danger',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '危险按钮',
            'en-US': 'Syntactic sugar',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '语法糖，设置危险按钮。当设置 color 时会以后者为准',
            'en-US':
              'Syntactic sugar. Set the danger status of button. will follow color if provided',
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
            'zh-CN': '设置按钮失效状态',
            'en-US': 'Disabled state of button',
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
              'Make background transparent and invert text and border colors',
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
            'en-US': 'Redirect url of link button',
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
            'en-US': 'Set the original html type of button, see: MDN',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'submit',
                value: 'submit',
              },
              {
                title: 'reset',
                value: 'reset',
              },
              {
                title: 'button',
                value: 'button',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'button',
      },
      {
        name: 'icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '按钮的图标组件',
            'en-US': 'icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置按钮的图标组件',
            'en-US': 'Set the icon component of button',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'antd',
              component: 'Icon',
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
          {
            componentName: 'StringSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'iconPlacement',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '按钮图标组件的位置',
            'en-US': 'iconPlacement',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置按钮图标组件的位置',
            'en-US': 'Set the icon position of button',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'start',
                value: 'start',
              },
              {
                title: 'end',
                value: 'end',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'start',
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
            'en-US': 'Set the loading status of button',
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
            'en-US': 'Can be used to set button shape',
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
            'en-US': 'Set the size of button',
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
                title: 'medium',
                value: 'medium',
              },
              {
                title: 'small',
                value: 'small',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'medium',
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
              'Same as target attribute of a, works when href is specified',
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
            'en-US': 'Syntactic sugar',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '语法糖，设置按钮类型。当设置 variant 与 color 时以后者为准',
            'en-US':
              'Syntactic sugar. Set button type. Will follow variant & color if provided',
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
      {
        name: 'variant',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '按钮的变体',
            'en-US': 'Button variant',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置按钮的变体',
            'en-US': 'Set button variant',
          },
        },
        setter: {
          componentName: 'SelectSetter',
          props: {
            options: [
              {
                title: 'outlined',
                value: 'outlined',
              },
              {
                title: 'dashed',
                value: 'dashed',
              },
              {
                title: 'solid',
                value: 'solid',
              },
              {
                title: 'filled',
                value: 'filled',
              },
              {
                title: 'text',
                value: 'text',
              },
              {
                title: 'link',
                value: 'link',
              },
            ],
          },
        },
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
            'zh-CN': '点击按钮时的回调',
            'en-US': 'Set the handler to handle click event',
          },
          template:
            "onClick(...args) {\n  // Set the handler to handle click event\n  console.log('onClick', ...args)\n}",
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
        componentName: 'Button',
        props: {
          type: 'primary',
        },
        children: '按钮',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
