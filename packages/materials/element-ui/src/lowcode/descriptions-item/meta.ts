import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (descriptions); see https://element.eleme.cn/#/zh-CN/component/descriptions
const meta = {
  componentName: 'ElDescriptionsItem',
  title: {
    type: 'i18n',
    'zh-CN': '描述列表 DescriptionsItem',
    'en-US': 'Descriptions DescriptionsItem',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '数据展示',
    'en-US': 'Data',
  },
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/descriptions',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'label',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标签文本',
            'en-US': 'Label text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标签文本',
            'en-US': 'label text',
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
            'zh-CN': '列的数量',
            'en-US': 'Colspan of column',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '列的数量',
            'en-US': 'colspan of column',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 1,
      },
      {
        name: 'labelClassName',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义标签类名',
            'en-US': 'Custom label class name',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义标签类名',
            'en-US': 'custom label class name',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'contentClassName',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义内容类名',
            'en-US': 'Custom content class name',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义内容类名',
            'en-US': 'custom content class name',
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
            'en-US': 'Custom label style',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义标签样式',
            'en-US': 'custom label style',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'contentStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义内容样式',
            'en-US': 'Custom content style',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义内容样式',
            'en-US': 'custom content style',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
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
        parentWhitelist: ['ElDescriptions'],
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
        componentName: 'ElDescriptionsItem',
        props: {
          label: '名称',
        },
        children: '内容',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
