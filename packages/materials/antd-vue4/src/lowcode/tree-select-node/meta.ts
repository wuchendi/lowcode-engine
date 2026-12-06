import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (tree-select); see https://antdv.com/components/tree-select-cn
const meta = {
  componentName: 'ATreeSelectNode',
  title: {
    type: 'i18n',
    'zh-CN': '树选择 TreeSelectNode',
    'en-US': 'TreeSelect TreeSelectNode',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '数据录入',
    'en-US': 'Data Entry',
  },
  docUrl: 'https://antdv.com/components/tree-select-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用',
            'en-US': 'Disabled or not',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用',
            'en-US': 'Disabled or not',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '树节点显示的内容',
            'en-US': 'title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '树节点显示的内容',
            'en-US': 'Content showed on the treeNodes',
          },
        },
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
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
      nestingRule: {
        parentWhitelist: ['ATreeSelect'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '树选择 TreeSelectNode',
        'en-US': 'TreeSelect TreeSelectNode',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'ATreeSelectNode',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
