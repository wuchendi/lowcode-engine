import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (float-button); see https://ant.design/components/float-button-cn
const meta = {
  componentName: 'FloatButton',
  title: {
    type: 'i18n',
    'zh-CN': '悬浮按钮',
    'en-US': 'FloatButton',
  },
  description: {
    type: 'i18n',
    'zh-CN': '悬浮于页面上方的按钮。',
    'en-US': 'A button that floats at the top of the page.',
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
  docUrl: 'https://ant.design/components/float-button-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义图标',
            'en-US': 'icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义图标',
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
        name: 'content',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '文字及其它内容',
            'en-US': 'Text and other',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '文字及其它内容',
            'en-US': 'Text and other',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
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
        name: 'tooltip',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '气泡卡片的内容',
            'en-US': 'tooltip',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '气泡卡片的内容',
            'en-US': 'The text shown in the tooltip',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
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
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '按钮类型',
            'en-US': 'Button type',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置按钮类型',
            'en-US': 'Setting button type',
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
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'default',
      },
      {
        name: 'shape',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '按钮形状',
            'en-US': 'Button shape',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置按钮形状',
            'en-US': 'Setting button shape',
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
                title: 'square',
                value: 'square',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'circle',
      },
      {
        name: 'href',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '点击跳转的地址',
            'en-US': 'The target of hyperlink',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '点击跳转的地址，指定此属性 button 的行为和 a 链接一致',
            'en-US': 'The target of hyperlink',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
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
            'zh-CN': '相当于 a 标签的 target 属性，href 存在时生效',
            'en-US': 'Specifies where to display the linked URL',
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
        name: 'badge',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '带徽标数字的悬浮按钮',
            'en-US': 'Attach Badge to FloatButton',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '带徽标数字的悬浮按钮（不支持 status 以及相关属性）',
            'en-US':
              'Attach Badge to FloatButton. status and other props related are not supported.',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '按钮是否禁用',
            'en-US': 'disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '按钮是否禁用',
            'en-US': 'Whether the button is disabled',
          },
        },
        setter: 'BoolSetter',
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
        'zh-CN': '悬浮按钮',
        'en-US': 'FloatButton',
      },
      screenshot: './screenshots/float-button.webp',
      schema: {
        componentName: 'FloatButton',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
