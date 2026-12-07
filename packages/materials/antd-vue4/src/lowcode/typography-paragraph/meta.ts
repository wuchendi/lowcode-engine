import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (typography); see https://antdv.com/components/typography-cn
const meta = {
  componentName: 'ATypographyParagraph',
  title: {
    type: 'i18n',
    'zh-CN': '排版 TypographyParagraph',
    'en-US': 'Typography TypographyParagraph',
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
            'zh-CN':
              '自动溢出省略，为对象时可设置省略行数、是否可展开、添加后缀等',
            'en-US': 'Display ellipsis when text overflows',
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
      {
        name: 'copyableIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义拷贝图标',
            'en-US': 'Custom copy icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义拷贝图标',
            'en-US': 'Custom copy icon',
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
      },
      {
        name: 'copyableTooltip',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义提示文案',
            'en-US': 'Custom tooltip text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义提示文案，当 copyable.tooltip = false 时关闭',
            'en-US': 'Custom tooltip text, hide when copyable.tooltip = false',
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
      {
        name: 'editableIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义编辑图标',
            'en-US': 'Custom editable icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义编辑图标',
            'en-US': 'Custom editable icon',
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
      },
      {
        name: 'editableTooltip',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义提示文本',
            'en-US': 'Custom tooltip text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义提示文本，当 editable.tooltip = false 时关闭',
            'en-US': 'Custom tooltip text, hide when editable.tooltip = false',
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
      {
        name: 'ellipsisSymbol',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义展开描述文案',
            'en-US': 'Custom description of ellipsis',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义展开描述文案',
            'en-US': 'Custom description of ellipsis',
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
      {
        name: 'ellipsisTooltip',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '省略时',
            'en-US': 'Show tooltip when ellipsis',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '省略时，展示提示信息',
            'en-US': 'Show tooltip when ellipsis',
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
      {
        name: 'enterEnterIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'enterEnterIcon',
            'en-US': 'enterEnterIcon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '在编辑段中自定义“enter”图标',
            'en-US': 'enterEnterIcon',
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
        'zh-CN': '排版 TypographyParagraph',
        'en-US': 'Typography TypographyParagraph',
      },
      screenshot: './screenshots/typography-paragraph.webp',
      schema: {
        componentName: 'ATypographyParagraph',
        props: {},
        children: '排版',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
