import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (typography); see https://ant.design/components/typography-cn
const meta = {
  componentName: 'Typography.Text',
  title: {
    type: 'i18n',
    'zh-CN': '排版 Text',
    'en-US': 'Typography Text',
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
        name: 'ellipsis',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自动溢出省略',
            'en-US': 'ellipsis',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '自动溢出省略，为对象时不能设置省略行数、是否可展开、onExpand 展开事件。不同于 Typography.Paragraph，Text 组件自身不带 100% 宽度样式，因而默认情况下初次缩略后宽度便不再变化。如果需要自适应宽度，请手动配置宽度样式',
            'en-US':
              "Display ellipsis when text overflows, can't configure expandable, rows and onExpand by using object. Diff with Typography.Paragraph, Text do not have 100% width style which means it will fix width on the first ellipsis. If you want to have responsive ellipsis, please set width manually",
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
        'zh-CN': '排版 Text',
        'en-US': 'Typography Text',
      },
      screenshot: './screenshots/typography-text.webp',
      schema: {
        componentName: 'Typography.Text',
        props: {},
        children: '文本',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
