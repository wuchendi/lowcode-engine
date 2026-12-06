import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (typography); see https://ant.design/components/typography-cn
const meta = {
  componentName: 'Typography.Link',
  title: {
    type: 'i18n',
    'zh-CN': '排版 Link',
    'en-US': 'Typography Link',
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
  docUrl: 'https://ant.design/components/typography-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'href',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '跳转地址',
            'en-US': 'Link URL',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '跳转地址',
            'en-US': 'Link URL',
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
            'zh-CN': '打开方式',
            'en-US': 'Link target',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '打开方式，即 a 标签的 target 属性',
            'en-US': 'Link target, the target attribute of the a tag',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: '_self',
                value: '_self',
              },
              {
                title: '_blank',
                value: '_blank',
              },
              {
                title: '_parent',
                value: '_parent',
              },
              {
                title: '_top',
                value: '_top',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'ellipsis',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自动溢出省略',
            'en-US': 'Ellipsis on overflow',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自动溢出省略',
            'en-US': 'Ellipsis on overflow',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'actions',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '配置操作栏',
            'en-US': 'Configure the operation bar',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '配置操作栏',
            'en-US': 'Configure the operation bar',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'code',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '添加代码样式',
            'en-US': 'Code style',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '添加代码样式',
            'en-US': 'Code style',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'copyable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否可拷贝',
            'en-US': 'Whether to be copyable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否可拷贝，为对象时可进行各种自定义',
            'en-US':
              'Whether to be copyable, customize it via setting an object',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'delete',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '添加删除线样式',
            'en-US': 'Deleted line style',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '添加删除线样式',
            'en-US': 'Deleted line style',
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
            'zh-CN': '禁用文本',
            'en-US': 'Disabled content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '禁用文本',
            'en-US': 'Disabled content',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'editable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否可编辑',
            'en-US': 'If editable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否可编辑，为对象时可对编辑进行控制',
            'en-US': 'If editable. Can control edit state when is object',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'italic',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否斜体',
            'en-US': 'Italic style',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否斜体',
            'en-US': 'Italic style',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'keyboard',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '添加键盘样式',
            'en-US': 'Keyboard style',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '添加键盘样式',
            'en-US': 'Keyboard style',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'mark',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '添加标记样式',
            'en-US': 'Marked style',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '添加标记样式',
            'en-US': 'Marked style',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'shimmer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '展示闪烁文字效果',
            'en-US': 'Show a shimmer effect',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '展示闪烁文字效果，为对象时可进行配置',
            'en-US': 'Show a shimmer effect, customizable via an object',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'strong',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否加粗',
            'en-US': 'Bold style',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否加粗',
            'en-US': 'Bold style',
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
            'zh-CN': '文本类型',
            'en-US': 'Content type',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '文本类型',
            'en-US': 'Content type',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'secondary',
                value: 'secondary',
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
                title: 'danger',
                value: 'danger',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'underline',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '添加下划线样式',
            'en-US': 'Underlined style',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '添加下划线样式',
            'en-US': 'Underlined style',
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
            'zh-CN': '点击 Text 时的回调',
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
        'zh-CN': '排版 Link',
        'en-US': 'Typography Link',
      },
      screenshot: './screenshots/typography-link.webp',
      schema: {
        componentName: 'Typography.Link',
        props: {
          href: 'https://ant.design',
          target: '_blank',
        },
        children: '链接',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
