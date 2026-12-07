import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (collapse); see https://element.eleme.cn/#/zh-CN/component/collapse
const meta = {
  componentName: 'ElCollapseItem',
  title: {
    type: 'i18n',
    'zh-CN': '折叠面板 CollapseItem',
    'en-US': 'Collapse CollapseItem',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '其他',
    'en-US': 'Others',
  },
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/collapse',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'name',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '唯一标志符',
            'en-US': 'name',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '唯一标志符',
            'en-US': 'unique identification of the panel',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '面板标题',
            'en-US': 'Title of the panel',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '面板标题',
            'en-US': 'title of the panel',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用',
            'en-US': 'Disable the collapse item',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用',
            'en-US': 'disable the collapse item',
          },
        },
        setter: 'BoolSetter',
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
        parentWhitelist: ['ElCollapse'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '折叠面板 CollapseItem',
        'en-US': 'Collapse CollapseItem',
      },
      screenshot: './screenshots/collapse-item.webp',
      schema: {
        componentName: 'ElCollapseItem',
        props: {
          title: '面板',
        },
        children: '内容',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
