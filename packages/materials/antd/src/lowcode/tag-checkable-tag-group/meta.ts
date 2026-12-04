import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (tag); see https://ant.design/components/tag-cn
const meta = {
  componentName: 'Tag.CheckableTagGroup',
  title: '标签 CheckableTagGroup',
  group: 'Ant Design 组件',
  category: '数据展示',
  docUrl: 'https://ant.design/components/tag-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'defaultValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '初始选中值',
            'en-US': 'defaultValue',
          },
          tip: '初始选中值',
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '禁用选中',
            'en-US': 'disabled',
          },
          tip: '禁用选中',
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'multiple',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '多选模式',
            'en-US': 'multiple',
          },
          tip: '多选模式',
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'options',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选项列表',
            'en-US': 'options',
          },
          tip: '选项列表。对象类型的选项支持为每一项单独设置 className 和 style',
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'value',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选中值',
            'en-US': 'value',
          },
          tip: '选中值',
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'JsonSetter',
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
      title: '标签 CheckableTagGroup',
      screenshot: './screenshots/tag-checkable-tag-group.webp',
      schema: {
        componentName: 'Tag.CheckableTagGroup',
        props: {
          options: [
            {
              label: '选项一',
              value: 'a',
            },
            {
              label: '选项二',
              value: 'b',
            },
          ],
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
