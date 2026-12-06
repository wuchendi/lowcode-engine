import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (tag); see https://1x.antdv.com/components/tag-cn/
const meta = {
  componentName: 'ATag',
  title: {
    type: 'i18n',
    'zh-CN': '标签 Tag',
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
  docUrl: 'https://1x.antdv.com/components/tag-cn/',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'afterClose',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '关闭动画完成后的回调',
            'en-US': 'afterClose',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '关闭动画完成后的回调，请使用 close 事件, 我们将在下个版本删除此项',
            'en-US':
              'Callback executed when close animation is completed, please use close event, we will remove this in the next version',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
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
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示标签',
            'en-US': 'v-model',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示标签',
            'en-US': 'Whether the Tag is closed or not',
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
        'zh-CN': '标签 Tag',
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
