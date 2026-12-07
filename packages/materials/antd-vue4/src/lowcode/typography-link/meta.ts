import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (typography); see https://antdv.com/components/typography-cn
const meta = {
  componentName: 'ATypographyLink',
  title: {
    type: 'i18n',
    'zh-CN': '排版 TypographyLink',
    'en-US': 'Typography TypographyLink',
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
        name: 'editableEnterIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'editableEnterIcon',
            'en-US': 'editableEnterIcon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '在编辑段中自定义“enter”图标',
            'en-US': 'Custom "enter" icon in the edit field',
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
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onClick',
          description: {
            type: 'i18n',
            'zh-CN': '点击时触发',
            'en-US': 'Triggered on click',
          },
          template:
            "onClick(event, extParams) {\n  console.log('onClick', event)\n}",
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
        'zh-CN': '排版 TypographyLink',
        'en-US': 'Typography TypographyLink',
      },
      screenshot: './screenshots/typography-link.webp',
      schema: {
        componentName: 'ATypographyLink',
        props: {
          href: 'https://antdv.com',
          target: '_blank',
        },
        children: '链接',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
