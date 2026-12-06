import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (tag); see https://antdv.com/components/tag-cn
const meta = {
  componentName: 'ATag',
  title: {
    type: 'i18n',
    'zh-CN': '标签',
    'en-US': 'Tag',
  },
  description: {
    type: 'i18n',
    'zh-CN': '进行标记和分类的小标签。',
    'en-US': 'Tag for categorizing or markup.',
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
  docUrl: 'https://antdv.com/components/tag-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'closable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标签是否可以关闭',
            'en-US': 'closable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标签是否可以关闭',
            'en-US': 'Whether the Tag can be closed',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'closeIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义关闭按钮',
            'en-US': 'Custom close icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义关闭按钮',
            'en-US': 'Custom close icon',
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
        name: 'bordered',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否有边框',
            'en-US': 'Whether has border style',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否有边框',
            'en-US': 'Whether has border style',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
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
        {
          name: 'onClose',
          description: {
            type: 'i18n',
            'zh-CN': '关闭时的回调',
            'en-US': 'Callback executed when tag is closed',
          },
          template:
            "onClose(extParams) {\n  // Callback executed when tag is closed\n  console.log('onClose', extParams)\n}",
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
        componentName: 'ATag',
        props: {},
        children: '标签',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
