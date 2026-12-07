import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (typography); see https://antdv.com/components/typography-cn
const meta = {
  componentName: 'ATypographyText',
  title: {
    type: 'i18n',
    'zh-CN': '排版 TypographyText',
    'en-US': 'Typography TypographyText',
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
  docUrl: 'https://antdv.com/components/typography-cn',
  devMode: 'proCode',
  configure: {
    props: [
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
        name: 'v-model:content',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'v-model:content',
            'en-US': 'v-model:content',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '当使用 ellipsis 或 editable 时，使用 content 代替 children',
            'en-US':
              'When using ellipsis or editable, use content instead of children',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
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
            'zh-CN': '自动溢出省略',
            'en-US': 'Display ellipsis when text overflows',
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
      events: [],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '排版 TypographyText',
        'en-US': 'Typography TypographyText',
      },
      screenshot: './screenshots/typography-text.webp',
      schema: {
        componentName: 'ATypographyText',
        props: {},
        children: '排版',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
