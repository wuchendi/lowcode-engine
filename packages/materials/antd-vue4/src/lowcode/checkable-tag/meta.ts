import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (tag); see https://antdv.com/components/tag-cn
const meta = {
  componentName: 'ACheckableTag',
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
  docUrl: 'https://antdv.com/components/tag-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model:checked',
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
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '点击标签时触发的回调',
            'en-US': 'Callback executed when Tag is checked/unchecked',
          },
          template:
            "onChange(extParams) {\n  // Callback executed when Tag is checked/unchecked\n  console.log('onChange', extParams)\n}",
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
      screenshot: './screenshots/checkable-tag.webp',
      schema: {
        componentName: 'ACheckableTag',
        props: {
          checked: true,
        },
        children: '标签',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
