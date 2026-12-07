import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (tree); see https://1x.antdv.com/components/tree-cn/
const meta = {
  componentName: 'ATreeTreeNode',
  title: {
    type: 'i18n',
    'zh-CN': '树形控件 TreeNode',
    'en-US': 'Tree TreeNode',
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
  docUrl: 'https://1x.antdv.com/components/tree-cn/',
  devMode: 'proCode',
  configure: {
    props: [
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
            'zh-CN': '禁掉响应',
            'en-US': 'Disables the treeNode',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '禁掉响应',
            'en-US': 'Disables the treeNode',
          },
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
            'zh-CN': '自定义图标',
            'en-US': 'Customize icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义图标。可接收组件，props 为当前节点 props',
            'en-US':
              'customize icon. When you pass component, whose render will receive full TreeNode props as component props',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'antd3',
              component: 'AIcon',
              nameProp: 'type',
            },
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
      {
        name: 'isLeaf',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '设置为叶子节点',
            'en-US': 'isLeaf',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置为叶子节点(设置了loadData时有效)',
            'en-US':
              'Determines if this is a leaf node(effective when loadData is specified)',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'selectable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '节点是否可被选中',
            'en-US': 'selectable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置节点是否可被选中',
            'en-US': 'Set whether the treeNode can be selected',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标题',
            'en-US': 'Title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标题',
            'en-US': 'Title',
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
        parentWhitelist: ['ATree'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '树形控件 TreeNode',
        'en-US': 'Tree TreeNode',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'ATreeTreeNode',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
