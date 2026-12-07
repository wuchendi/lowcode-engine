import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (tag); see https://ant.design/components/tag-cn
const meta = {
  componentName: 'Tag',
  title: {
    type: 'i18n',
    'zh-CN': '标签',
    'en-US': 'Tag',
  },
  description: {
    type: 'i18n',
    'zh-CN': '进行标记和分类的小标签。',
    'en-US': 'Used for marking and categorization.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '数据展示',
    'en-US': 'Data Display',
  },
  docUrl: 'https://ant.design/components/tag-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'closable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示关闭按钮',
            'en-US': 'closable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示关闭按钮，也可通过对象配置关闭图标和 aria-* 属性',
            'en-US':
              'Whether to show the close button. An object can configure the close icon and aria-* attributes',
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
        name: 'closeIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义关闭图标',
            'en-US': 'Custom close icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '自定义关闭图标，是 closable 的简便配置方式。未设置 closable 时，设置为 true 显示默认关闭按钮，设置为 null 或 false 隐藏关闭按钮（5.7.0 起支持）',
            'en-US':
              'Custom close icon, as a shorthand for closable. When closable is not set, true shows the default close button, while null or false hides it (supported since 5.7.0)',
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
        name: 'color',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标签色',
            'en-US': 'Color of the Tag',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标签色',
            'en-US': 'Color of the Tag',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用标签',
            'en-US': 'disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用标签',
            'en-US': 'Whether the tag is disabled',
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
            'zh-CN': '点击跳转的地址，指定此属性tag组件会渲染成  标签',
            'en-US':
              'The address to jump when clicking, when this property is specified, the tag component will be rendered as an  tag',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图标',
            'en-US': 'The icon of tag',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置图标',
            'en-US': 'Set the icon of tag',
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
            'en-US':
              'Same as target attribute of a, works when href is specified',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'variant',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标签变体',
            'en-US': 'Variant of the tag',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标签变体',
            'en-US': 'Variant of the tag',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'filled',
                value: 'filled',
              },
              {
                title: 'solid',
                value: 'solid',
              },
              {
                title: 'outlined',
                value: 'outlined',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'filled',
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
            'zh-CN': '关闭时的回调（可通过 e.preventDefault() 来阻止默认行为）',
            'en-US':
              'Callback executed when tag is closed (can be prevented by e.preventDefault())',
          },
          template:
            "onClose(...args) {\n  // Callback executed when tag is closed (can be prevented by e.preventDefault())\n  console.log('onClose', ...args)\n}",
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
        'zh-CN': '标签',
        'en-US': 'Tag',
      },
      screenshot: './screenshots/tag.webp',
      schema: {
        componentName: 'Tag',
        props: {},
        children: '标签',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
