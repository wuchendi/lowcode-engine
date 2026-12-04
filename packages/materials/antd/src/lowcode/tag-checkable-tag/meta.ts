import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (tag); see https://ant.design/components/tag-cn
const meta = {
  componentName: 'Tag.CheckableTag',
  title: '标签 CheckableTag',
  group: 'Ant Design 组件',
  category: '数据展示',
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
            'en-US': 'checked',
          },
          tip: '设置标签的选中状态',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图标',
            'en-US': 'icon',
          },
          tip: '设置图标',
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
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onChange',
          description: '点击标签时触发的回调',
          template:
            "onChange(...args) {\n  // 点击标签时触发的回调\n  console.log('onChange', ...args)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: '标签 CheckableTag',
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
