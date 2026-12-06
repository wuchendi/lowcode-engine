import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (tree-select); see https://1x.antdv.com/components/tree-select-cn/
const meta = {
  componentName: 'ATreeSelectTreeNode',
  title: {
    type: 'i18n',
    'zh-CN': '树型选择控件 TreeNode',
    'en-US': 'TreeSelect TreeNode',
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
  docUrl: 'https://1x.antdv.com/components/tree-select-cn/',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'selectable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否可选',
            'en-US': 'Can be selected',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否可选',
            'en-US': 'can be selected',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'checkable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'checkable',
            'en-US': 'When Tree is checkable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当树为 checkable 时，设置独立节点是否展示 Checkbox',
            'en-US':
              'When Tree is checkable, set TreeNode display Checkbox or not',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'disableCheckbox',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '禁掉 checkbox',
            'en-US': 'disableCheckbox',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '禁掉 checkbox',
            'en-US': 'Disables the checkbox of the treeNode',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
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
        name: 'isLeaf',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否是叶子节点',
            'en-US': 'Leaf node or not',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否是叶子节点',
            'en-US': 'Leaf node or not',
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
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'value',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '默认根据此属性值进行筛选',
            'en-US': 'value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '默认根据此属性值进行筛选（其值在整个树范围内唯一）',
            'en-US':
              'Will be treated as treeNodeFilterProp by default, should be unique in the tree',
          },
        },
        setter: 'StringSetter',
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
      nestingRule: {
        parentWhitelist: ['ATreeSelect'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '树型选择控件 TreeNode',
        'en-US': 'TreeSelect TreeNode',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'ATreeSelectTreeNode',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
