import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (descriptions); see https://1x.antdv.com/components/descriptions-cn/
const meta = {
  componentName: 'ADescriptionsItem',
  title: {
    type: 'i18n',
    'zh-CN': '描述列表 Item',
    'en-US': 'Descriptions Item',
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
  docUrl: 'https://1x.antdv.com/components/descriptions-cn/',
  devMode: 'proCode',
  configure: {
    props: [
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
        'zh-CN': '描述列表 Item',
        'en-US': 'Descriptions Item',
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
