import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (tree); see https://1x.antdv.com/components/tree-cn/
const meta = {
  componentName: 'ATree',
  title: {
    type: 'i18n',
    'zh-CN': '树形控件',
    'en-US': 'Tree',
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
        name: 'blockNode',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否节点占据一行',
            'en-US': 'blockNode',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否节点占据一行',
            'en-US': 'Whether treeNode fill remaining horizontal space',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'treeData',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'treeNodes 数据',
            'en-US': 'TreeNode of tree',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'treeNodes 数据，如果设置则不需要手动构造 TreeNode 节点（key 在整个树范围内唯一）',
            'en-US': 'treeNode of tree, please use treeNodes before v1.1.4',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: {
                componentName: 'ObjectSetter',
                initialValue: {
                  type: 'JSFunction',
                  value:
                    '() => ({"key":Math.random().toString(36).slice(2, 8),"title":"节点"})',
                },
                props: {
                  config: {
                    items: [
                      {
                        name: 'key',
                        title: {
                          type: 'i18n',
                          'zh-CN': '唯一标识',
                          'en-US': 'Key',
                        },
                        setter: 'StringSetter',
                        isRequired: true,
                      },
                      {
                        name: 'title',
                        title: {
                          type: 'i18n',
                          'zh-CN': '标题',
                          'en-US': 'Title',
                        },
                        setter: 'StringSetter',
                        isRequired: true,
                      },
                      {
                        name: 'disabled',
                        title: {
                          type: 'i18n',
                          'zh-CN': '是否禁用',
                          'en-US': 'Disabled',
                        },
                        setter: 'BoolSetter',
                      },
                      {
                        name: 'disableCheckbox',
                        title: {
                          type: 'i18n',
                          'zh-CN': '禁用复选框',
                          'en-US': 'Disable checkbox',
                        },
                        setter: 'BoolSetter',
                      },
                      {
                        name: 'selectable',
                        title: {
                          type: 'i18n',
                          'zh-CN': '是否可选中',
                          'en-US': 'Selectable',
                        },
                        setter: 'BoolSetter',
                      },
                      {
                        name: 'isLeaf',
                        title: {
                          type: 'i18n',
                          'zh-CN': '是否叶子节点',
                          'en-US': 'Leaf',
                        },
                        setter: 'BoolSetter',
                      },
                    ],
                  },
                },
              },
              childrenKey: 'children',
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'replaceFields',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'replaceFields',
            'en-US': 'Replace the title',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '替换 treeNode 中 title,key,children 字段为 treeData 中对应的字段',
            'en-US':
              'Replace the title,key and children fields in treeNode with the corresponding fields in treeData',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'autoExpandParent',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否自动展开父节点',
            'en-US': 'autoExpandParent',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否自动展开父节点',
            'en-US': 'Whether to automatically expand a parent treeNode',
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
            'en-US': 'checkable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '节点前添加 Checkbox 复选框',
            'en-US': 'Adds a Checkbox before the treeNodes',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选中复选框的树节点',
            'en-US': 'v-model',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '（受控）选中复选框的树节点（注意：父子节点有关联，如果传入父节点 key，则子节点自动选中；相应当子节点 key 都传入，父节点也自动选中。当设置checkable和checkStrictly，它是一个有checked和halfChecked属性的对象，并且父子节点的选中与否不再关联',
            'en-US':
              "(Controlled) Specifies the keys of the checked treeNodes (PS: When this specifies the key of a treeNode which is also a parent treeNode, all the children treeNodes of will be checked; and vice versa, when it specifies the key of a treeNode which is a child treeNode, its parent treeNode will also be checked. When checkable and checkStrictly is true, its object has checked and halfChecked property. Regardless of whether the child or parent treeNode is checked, they won't impact each other.",
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: 'StringSetter',
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'checkStrictly',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'checkStrictly',
            'en-US': 'Check treeNode precisely',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'checkable 状态下节点选择完全受控（父子节点选中状态不再关联）',
            'en-US':
              'Check treeNode precisely; parent treeNode and children treeNodes are not associated',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'defaultCheckedKeys',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '默认选中复选框的树节点',
            'en-US': 'defaultCheckedKeys',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '默认选中复选框的树节点',
            'en-US': 'Specifies the keys of the default checked treeNodes',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: 'StringSetter',
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'defaultExpandAll',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '默认展开所有树节点',
            'en-US': 'defaultExpandAll',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '默认展开所有树节点',
            'en-US': 'Whether to expand all treeNodes by default',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'defaultExpandedKeys',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '默认展开指定的树节点',
            'en-US': 'defaultExpandedKeys',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '默认展开指定的树节点',
            'en-US': 'Specify the keys of the default expanded treeNodes',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: 'StringSetter',
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'defaultExpandParent',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '默认展开父节点',
            'en-US': 'defaultExpandParent',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '默认展开父节点',
            'en-US': 'auto expand parent treeNodes when init',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'defaultSelectedKeys',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '默认选中的树节点',
            'en-US': 'defaultSelectedKeys',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '默认选中的树节点',
            'en-US': 'Specifies the keys of the default selected treeNodes',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: 'StringSetter',
            },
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
            'zh-CN': '将树禁用',
            'en-US': 'Whether disabled the tree',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '将树禁用',
            'en-US': 'whether disabled the tree',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'draggable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '节点可拖拽',
            'en-US': 'draggable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置节点可拖拽',
            'en-US': 'Specifies whether this Tree is draggable (IE > 8)',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'expandedKeys',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '展开指定的树节点',
            'en-US': 'expandedKeys',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '（受控）展开指定的树节点',
            'en-US':
              '(Controlled) Specifies the keys of the expanded treeNodes',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: 'StringSetter',
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'filterTreeNode',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '按需筛选树节点',
            'en-US': 'filterTreeNode',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '按需筛选树节点（高亮），返回 true',
            'en-US':
              'Defines a function to filter (highlight) treeNodes. When the function returns true, the corresponding treeNode will be highlighted',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'loadData',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '异步加载数据',
            'en-US': 'Load data asynchronously',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '异步加载数据',
            'en-US': 'Load data asynchronously',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'loadedKeys',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '已经加载的节点',
            'en-US': 'Loaded tree nodes',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '（受控）已经加载的节点，需要配合 loadData 使用',
            'en-US':
              '(Controlled) Set loaded tree nodes. Need work with loadData',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: 'StringSetter',
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'multiple',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '支持点选多个节点',
            'en-US': 'multiple',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '支持点选多个节点（节点本身）',
            'en-US': 'Allows selecting multiple treeNodes',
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
            'zh-CN': '是否可选中',
            'en-US': 'Whether can be selected',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否可选中',
            'en-US': 'whether can be selected',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'selectedKeys',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选中的树节点',
            'en-US': 'selectedKeys',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '（受控）设置选中的树节点',
            'en-US':
              '(Controlled) Specifies the keys of the selected treeNodes',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: 'StringSetter',
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'showIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'showIcon',
            'en-US': 'showIcon',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '是否展示 TreeNode title 前的图标，没有默认样式，如设置为 true，需要自行定义图标相关样式',
            'en-US':
              "Shows the icon before a TreeNode's title. There is no default style; you must set a custom style for it if set to true",
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'switcherIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义树节点的展开/折叠图标',
            'en-US': 'switcherIcon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义树节点的展开/折叠图标',
            'en-US': 'customize collapse/expand icon of tree node',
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
        name: 'showLine',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否展示连接线',
            'en-US': 'Shows a connecting line',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否展示连接线',
            'en-US': 'Shows a connecting line',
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
            'zh-CN': '标题',
            'en-US': 'Title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标题',
            'en-US': 'title',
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
      events: [
        {
          name: 'onCheck',
          description: {
            type: 'i18n',
            'zh-CN': '点击复选框触发',
            'en-US': 'Callback function for when the onCheck event occurs',
          },
          template:
            "onCheck(extParams) {\n  // Callback function for when the onCheck event occurs\n  console.log('onCheck', extParams)\n}",
        },
        {
          name: 'onDragend',
          description: {
            type: 'i18n',
            'zh-CN': 'dragend 触发时调用',
            'en-US': 'Callback function for when the onDragEnd event occurs',
          },
          template:
            "onDragend(extParams) {\n  // Callback function for when the onDragEnd event occurs\n  console.log('onDragend', extParams)\n}",
        },
        {
          name: 'onDragenter',
          description: {
            type: 'i18n',
            'zh-CN': 'dragenter 触发时调用',
            'en-US': 'Callback function for when the onDragEnter event occurs',
          },
          template:
            "onDragenter(extParams) {\n  // Callback function for when the onDragEnter event occurs\n  console.log('onDragenter', extParams)\n}",
        },
        {
          name: 'onDragleave',
          description: {
            type: 'i18n',
            'zh-CN': 'dragleave 触发时调用',
            'en-US': 'Callback function for when the onDragLeave event occurs',
          },
          template:
            "onDragleave(extParams) {\n  // Callback function for when the onDragLeave event occurs\n  console.log('onDragleave', extParams)\n}",
        },
        {
          name: 'onDragover',
          description: {
            type: 'i18n',
            'zh-CN': 'dragover 触发时调用',
            'en-US': 'Callback function for when the onDragOver event occurs',
          },
          template:
            "onDragover(extParams) {\n  // Callback function for when the onDragOver event occurs\n  console.log('onDragover', extParams)\n}",
        },
        {
          name: 'onDragstart',
          description: {
            type: 'i18n',
            'zh-CN': '开始拖拽时调用',
            'en-US': 'Callback function for when the onDragStart event occurs',
          },
          template:
            "onDragstart(extParams) {\n  // Callback function for when the onDragStart event occurs\n  console.log('onDragstart', extParams)\n}",
        },
        {
          name: 'onDrop',
          description: {
            type: 'i18n',
            'zh-CN': 'drop 触发时调用',
            'en-US': 'Callback function for when the onDrop event occurs',
          },
          template:
            "onDrop(extParams) {\n  // Callback function for when the onDrop event occurs\n  console.log('onDrop', extParams)\n}",
        },
        {
          name: 'onExpand',
          description: {
            type: 'i18n',
            'zh-CN': '展开/收起节点时触发',
            'en-US':
              'Callback function for when a treeNode is expanded or collapsed',
          },
          template:
            "onExpand(extParams) {\n  // Callback function for when a treeNode is expanded or collapsed\n  console.log('onExpand', extParams)\n}",
        },
        {
          name: 'onLoad',
          description: {
            type: 'i18n',
            'zh-CN': '节点加载完毕时触发',
            'en-US': 'Callback function for when a treeNode is loaded',
          },
          template:
            "onLoad(extParams) {\n  // Callback function for when a treeNode is loaded\n  console.log('onLoad', extParams)\n}",
        },
        {
          name: 'onRightClick',
          description: {
            type: 'i18n',
            'zh-CN': '响应右键点击',
            'en-US':
              'Callback function for when the user right clicks a treeNode',
          },
          template:
            "onRightClick(extParams) {\n  // Callback function for when the user right clicks a treeNode\n  console.log('onRightClick', extParams)\n}",
        },
        {
          name: 'onSelect',
          description: {
            type: 'i18n',
            'zh-CN': '点击树节点触发',
            'en-US': 'Callback function for when the user clicks a treeNode',
          },
          template:
            "onSelect(extParams) {\n  // Callback function for when the user clicks a treeNode\n  console.log('onSelect', extParams)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {
      isContainer: true,
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '树形控件',
        'en-US': 'Tree',
      },
      screenshot: './screenshots/tree.webp',
      schema: {
        componentName: 'ATree',
        props: {
          treeData: [
            {
              title: '节点一',
              value: '1',
              key: '1',
              children: [
                {
                  title: '子节点',
                  value: '1-1',
                  key: '1-1',
                },
              ],
            },
            {
              title: '节点二',
              value: '2',
              key: '2',
            },
          ],
          defaultExpandAll: true,
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
