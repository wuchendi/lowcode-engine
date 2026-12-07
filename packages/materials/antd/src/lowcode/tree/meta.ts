import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (tree); see https://ant.design/components/tree-cn
const meta = {
  componentName: 'Tree',
  title: {
    type: 'i18n',
    'zh-CN': '树形控件',
    'en-US': 'Tree',
  },
  description: {
    type: 'i18n',
    'zh-CN': '多层次的结构列表。',
    'en-US': 'Multiple-level structure list.',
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
  docUrl: 'https://ant.design/components/tree-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'allowDrop',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否允许拖拽时放置在该节点',
            'en-US': 'allowDrop',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否允许拖拽时放置在该节点',
            'en-US': 'Whether to allow dropping on the node',
          },
        },
        setter: [
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'JsonSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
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
        defaultValue: false,
      },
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
            'en-US': 'Add a Checkbox before the treeNodes',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'checkedKeys',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选中复选框的树节点',
            'en-US': 'checkedKeys',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '（受控）选中复选框的树节点（注意：父子节点有关联，如果传入父节点 key，则子节点自动选中；相应当子节点 key 都传入，父节点也自动选中。当设置 checkable 和 checkStrictly，它是一个有checked和halfChecked属性的对象，并且父子节点的选中与否不再关联',
            'en-US':
              "(Controlled) Specifies the keys of the checked treeNodes (PS: When this specifies the key of a treeNode which is also a parent treeNode, all the children treeNodes of will be checked; and vice versa, when it specifies the key of a treeNode which is a child treeNode, its parent treeNode will also be checked. When checkable and checkStrictly is true, its object has checked and halfChecked property. Regardless of whether the child or parent treeNode is checked, they won't impact each other",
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
            'en-US': 'If auto expand parent treeNodes when init',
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
            'en-US': 'disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '将树禁用',
            'en-US': 'Whether the tree is disabled',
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
            'zh-CN': '设置节点可拖拽，可以通过 icon: false 关闭拖拽提示图标',
            'en-US':
              'Specifies whether this Tree or the node is draggable. Use icon: false to disable drag handler icon',
          },
        },
        setter: [
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'JsonSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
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
        name: 'fieldNames',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'fieldNames',
            'en-US': 'Customize node title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义节点 title、key、children 的字段',
            'en-US': 'Customize node title, key, children field name',
          },
        },
        setter: 'JsonSetter',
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
        name: 'height',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'height 为正数时',
            'en-US': 'height',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'height 为正数时，无论 virtual 如何设置，均限制树的纵向滚动区域的最大高度。省略 height 或将其设为 0 时，树的高度随内容增长。',
            'en-US':
              "A positive value sets the maximum height of the Tree's vertical scroll area with either virtual setting. The Tree grows with its content when height is omitted or 0.",
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '在标题之前插入自定义图标',
            'en-US': 'icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '在标题之前插入自定义图标。需要设置 showIcon 为 true',
            'en-US':
              'Insert a custom icon before the title. Need to set showIcon to true',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'antd',
              component: 'Icon',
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
          {
            componentName: 'FunctionSetter',
          },
        ],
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
              '(Controlled) Set loaded tree nodes. Need to work with loadData',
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
        name: 'motion',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义树的动画配置',
            'en-US': 'motion',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义树的动画配置',
            'en-US': 'Custom motion config for the tree',
          },
        },
        setter: 'StringSetter',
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
            'en-US': 'selectable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否可选中',
            'en-US': 'Whether it can be selected',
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
            'zh-CN': '（受控）设置选中的树节点，多选需设置 multiple 为 true',
            'en-US':
              '(Controlled) Specifies the keys of the selected treeNodes, multiple selection needs to set multiple to true',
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
            'zh-CN': '控制是否展示 icon 节点',
            'en-US': 'showIcon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '控制是否展示 icon 节点，没有默认样式',
            'en-US':
              'Controls whether to display the icon node (no default style)',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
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
        setter: [
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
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
            'zh-CN':
              '自定义树节点的展开/折叠图标（showLine 下不会自动 rotate）',
            'en-US':
              'Customize expand/collapse icons for tree nodes (Will not rotate automatically in showLine mode)',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'antd',
              component: 'Icon',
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
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'switcherLoadingIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义树节点的加载图标',
            'en-US': 'switcherLoadingIcon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义树节点的加载图标',
            'en-US': 'Customize loading icons for tree nodes',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'antd',
              component: 'Icon',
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
          {
            componentName: 'StringSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'titleRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义渲染节点',
            'en-US': 'titleRender',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义渲染节点',
            'en-US': 'Customize tree node title render',
          },
        },
        setter: [
          {
            componentName: 'FunctionSetter',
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
        name: 'treeData',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'treeNodes 数据',
            'en-US': 'The treeNodes data Array',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'treeNodes 数据，如果设置则不需要手动构造 TreeNode 节点（key 在整个树范围内唯一）',
            'en-US':
              'The treeNodes data Array, if set it then you need not to construct children TreeNode. (key should be unique across the whole array)',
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
                        name: 'icon',
                        title: {
                          type: 'i18n',
                          'zh-CN': '图标',
                          'en-US': 'Icon',
                        },
                        setter: [
                          {
                            componentName: 'CIconSetter',
                            props: {
                              library: 'antd',
                              component: 'Icon',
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
        name: 'virtual',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'virtual',
            'en-US': 'virtual',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'height 为正数时是否启用节点的虚拟渲染',
            'en-US':
              'Whether to virtualize node rendering when height is positive',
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
          name: 'onCheck',
          description: {
            type: 'i18n',
            'zh-CN': '点击复选框触发',
            'en-US': 'Callback function for when the onCheck event occurs',
          },
          template:
            "onCheck(...args) {\n  // Callback function for when the onCheck event occurs\n  console.log('onCheck', ...args)\n}",
        },
        {
          name: 'onDoubleClick',
          description: {
            type: 'i18n',
            'zh-CN': '双击树节点触发',
            'en-US':
              'Callback function for when the user double clicks a treeNode',
          },
          template:
            "onDoubleClick(...args) {\n  // Callback function for when the user double clicks a treeNode\n  console.log('onDoubleClick', ...args)\n}",
        },
        {
          name: 'onDragEnd',
          description: {
            type: 'i18n',
            'zh-CN': 'dragend 触发时调用',
            'en-US': 'Callback function for when the onDragEnd event occurs',
          },
          template:
            "onDragEnd(...args) {\n  // Callback function for when the onDragEnd event occurs\n  console.log('onDragEnd', ...args)\n}",
        },
        {
          name: 'onDragEnter',
          description: {
            type: 'i18n',
            'zh-CN': 'dragenter 触发时调用',
            'en-US': 'Callback function for when the onDragEnter event occurs',
          },
          template:
            "onDragEnter(...args) {\n  // Callback function for when the onDragEnter event occurs\n  console.log('onDragEnter', ...args)\n}",
        },
        {
          name: 'onDragLeave',
          description: {
            type: 'i18n',
            'zh-CN': 'dragleave 触发时调用',
            'en-US': 'Callback function for when the onDragLeave event occurs',
          },
          template:
            "onDragLeave(...args) {\n  // Callback function for when the onDragLeave event occurs\n  console.log('onDragLeave', ...args)\n}",
        },
        {
          name: 'onDragOver',
          description: {
            type: 'i18n',
            'zh-CN': 'dragover 触发时调用',
            'en-US': 'Callback function for when the onDragOver event occurs',
          },
          template:
            "onDragOver(...args) {\n  // Callback function for when the onDragOver event occurs\n  console.log('onDragOver', ...args)\n}",
        },
        {
          name: 'onDragStart',
          description: {
            type: 'i18n',
            'zh-CN': '开始拖拽时调用',
            'en-US': 'Callback function for when the onDragStart event occurs',
          },
          template:
            "onDragStart(...args) {\n  // Callback function for when the onDragStart event occurs\n  console.log('onDragStart', ...args)\n}",
        },
        {
          name: 'onDrop',
          description: {
            type: 'i18n',
            'zh-CN': 'drop 触发时调用',
            'en-US': 'Callback function for when the onDrop event occurs',
          },
          template:
            "onDrop(...args) {\n  // Callback function for when the onDrop event occurs\n  console.log('onDrop', ...args)\n}",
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
            "onExpand(...args) {\n  // Callback function for when a treeNode is expanded or collapsed\n  console.log('onExpand', ...args)\n}",
        },
        {
          name: 'onLoad',
          description: {
            type: 'i18n',
            'zh-CN': '节点加载完毕时触发',
            'en-US': 'Callback function for when a treeNode is loaded',
          },
          template:
            "onLoad(...args) {\n  // Callback function for when a treeNode is loaded\n  console.log('onLoad', ...args)\n}",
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
            "onRightClick(...args) {\n  // Callback function for when the user right clicks a treeNode\n  console.log('onRightClick', ...args)\n}",
        },
        {
          name: 'onSelect',
          description: {
            type: 'i18n',
            'zh-CN': '点击树节点触发',
            'en-US': 'Callback function for when the user clicks a treeNode',
          },
          template:
            "onSelect(...args) {\n  // Callback function for when the user clicks a treeNode\n  console.log('onSelect', ...args)\n}",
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
        'zh-CN': '树形控件',
        'en-US': 'Tree',
      },
      screenshot: './screenshots/tree.webp',
      schema: {
        componentName: 'Tree',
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
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
