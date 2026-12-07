import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (descriptions); see https://antdv.com/components/descriptions-cn
const meta = {
  componentName: 'ADescriptionsItem',
  title: {
    type: 'i18n',
    'zh-CN': '描述列表 DescriptionsItem',
    'en-US': 'Descriptions DescriptionsItem',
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
  docUrl: 'https://antdv.com/components/descriptions-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'contentStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义内容样式',
            'en-US': 'Customize content style',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义内容样式',
            'en-US': 'Customize content style',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'label',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '内容的描述',
            'en-US': 'Description of the content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '内容的描述',
            'en-US': 'description of the content',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'labelStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义标签样式',
            'en-US': 'Customize label style',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义标签样式',
            'en-US': 'Customize label style',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'span',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '包含列的数量',
            'en-US': 'span',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '包含列的数量',
            'en-US': 'The number of columns included',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 1,
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [],
      loop: true,
      condition: true,
    },
    component: {
      isContainer: true,
      nestingRule: {
        parentWhitelist: ['ADescriptions'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '描述列表 DescriptionsItem',
        'en-US': 'Descriptions DescriptionsItem',
      },
      screenshot: './screenshots/descriptions-item.webp',
      schema: {
        componentName: 'ADescriptionsItem',
        props: {
          label: '名称',
        },
        children: '内容',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
