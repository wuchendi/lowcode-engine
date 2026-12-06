import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (tag); see https://ant.design/components/tag-cn
const meta = {
  componentName: 'Tag.CheckableTag',
  title: {
    type: 'i18n',
    'zh-CN': '标签 CheckableTag',
    'en-US': 'Tag CheckableTag',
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
        name: 'checked',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标签的选中状态',
            'en-US': 'Checked status of Tag',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置标签的选中状态',
            'en-US': 'Checked status of Tag',
          },
        },
        setter: 'BoolSetter',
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
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '点击标签时触发的回调',
            'en-US': 'Callback executed when Tag is checked/unchecked',
          },
          template:
            "onChange(...args) {\n  // Callback executed when Tag is checked/unchecked\n  console.log('onChange', ...args)\n}",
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
        'zh-CN': '标签 CheckableTag',
        'en-US': 'Tag CheckableTag',
      },
      screenshot: './screenshots/tag-checkable-tag.webp',
      schema: {
        componentName: 'Tag.CheckableTag',
        props: {},
        children: '标签',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
