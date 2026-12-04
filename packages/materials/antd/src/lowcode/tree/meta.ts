import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (tree); see https://ant.design/components/tree-cn
const meta = {
  componentName: 'Tree',
  title: '树形控件',
  group: 'Ant Design 组件',
  category: '数据展示',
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
          tip: '是否允许拖拽时放置在该节点',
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
          tip: '是否自动展开父节点',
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
          tip: '是否节点占据一行',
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
          tip: '节点前添加 Checkbox 复选框',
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
            'zh-CN': '受控）选中复选框的树节点',
            'en-US': 'checkedKeys',
          },
          tip: '（受控）选中复选框的树节点（注意：父子节点有关联，如果传入父节点 key，则子节点自动选中；相应当子节点 key 都传入，父节点也自动选中。当设置 checkable 和 checkStrictly，它是一个有checked和halfChecked属性的对象，并且父子节点的选中与否不再关联',
        },
        setter: [
          {
            componentName: 'StringSetter',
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
            'en-US': 'checkStrictly',
          },
          tip: 'checkable 状态下节点选择完全受控（父子节点选中状态不再关联）',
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
          tip: '默认选中复选框的树节点',
        },
        setter: [
          {
            componentName: 'StringSetter',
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
          tip: '默认展开所有树节点',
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
          tip: '默认展开指定的树节点',
        },
        setter: [
          {
            componentName: 'StringSetter',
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
          tip: '默认展开父节点',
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
          tip: '默认选中的树节点',
        },
        setter: [
          {
            componentName: 'StringSetter',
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
          tip: '将树禁用',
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
          tip: '设置节点可拖拽，可以通过 icon: false 关闭拖拽提示图标',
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
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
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
            'zh-CN': '受控）展开指定的树节点',
            'en-US': 'expandedKeys',
          },
          tip: '（受控）展开指定的树节点',
        },
        setter: [
          {
            componentName: 'StringSetter',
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
            'en-US': 'fieldNames',
          },
          tip: '自定义节点 title、key、children 的字段',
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
          tip: '按需筛选树节点（高亮），返回 true',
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
          tip: 'height 为正数时，无论 virtual 如何设置，均限制树的纵向滚动区域的最大高度。省略 height 或将其设为 0 时，树的高度随内容增长。',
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
          tip: '在标题之前插入自定义图标。需要设置 showIcon 为 true',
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
        name: 'loadData',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '异步加载数据',
            'en-US': 'loadData',
          },
          tip: '异步加载数据',
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'loadedKeys',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '受控）已经加载的节点',
            'en-US': 'loadedKeys',
          },
          tip: '（受控）已经加载的节点，需要配合 loadData 使用',
        },
        setter: [
          {
            componentName: 'StringSetter',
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
          tip: '自定义树的动画配置',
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
          tip: '支持点选多个节点（节点本身）',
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
          tip: '是否可选中',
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
            'zh-CN': '受控）设置选中的树节点',
            'en-US': 'selectedKeys',
          },
          tip: '（受控）设置选中的树节点，多选需设置 multiple 为 true',
        },
        setter: [
          {
            componentName: 'StringSetter',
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
          tip: '控制是否展示 icon 节点，没有默认样式',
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
            'en-US': 'showLine',
          },
          tip: '是否展示连接线',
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
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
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
          tip: '自定义树节点的展开/折叠图标（showLine 下不会自动 rotate）',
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
        name: 'switcherLoadingIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义树节点的加载图标',
            'en-US': 'switcherLoadingIcon',
          },
          tip: '自定义树节点的加载图标',
        },
        setter: [
          {
            componentName: 'StringSetter',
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
        name: 'titleRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义渲染节点',
            'en-US': 'titleRender',
          },
          tip: '自定义渲染节点',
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
            'en-US': 'treeData',
          },
          tip: 'treeNodes 数据，如果设置则不需要手动构造 TreeNode 节点（key 在整个树范围内唯一）',
        },
        setter: 'JsonSetter',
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
          tip: 'height 为正数时是否启用节点的虚拟渲染',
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
          description: '点击复选框触发',
          template:
            "onCheck(...args) {\n  // 点击复选框触发\n  console.log('onCheck', ...args)\n}",
        },
        {
          name: 'onDoubleClick',
          description: '双击树节点触发',
          template:
            "onDoubleClick(...args) {\n  // 双击树节点触发\n  console.log('onDoubleClick', ...args)\n}",
        },
        {
          name: 'onDragEnd',
          description: 'dragend 触发时调用',
          template:
            "onDragEnd(...args) {\n  // dragend 触发时调用\n  console.log('onDragEnd', ...args)\n}",
        },
        {
          name: 'onDragEnter',
          description: 'dragenter 触发时调用',
          template:
            "onDragEnter(...args) {\n  // dragenter 触发时调用\n  console.log('onDragEnter', ...args)\n}",
        },
        {
          name: 'onDragLeave',
          description: 'dragleave 触发时调用',
          template:
            "onDragLeave(...args) {\n  // dragleave 触发时调用\n  console.log('onDragLeave', ...args)\n}",
        },
        {
          name: 'onDragOver',
          description: 'dragover 触发时调用',
          template:
            "onDragOver(...args) {\n  // dragover 触发时调用\n  console.log('onDragOver', ...args)\n}",
        },
        {
          name: 'onDragStart',
          description: '开始拖拽时调用',
          template:
            "onDragStart(...args) {\n  // 开始拖拽时调用\n  console.log('onDragStart', ...args)\n}",
        },
        {
          name: 'onDrop',
          description: 'drop 触发时调用',
          template:
            "onDrop(...args) {\n  // drop 触发时调用\n  console.log('onDrop', ...args)\n}",
        },
        {
          name: 'onExpand',
          description: '展开/收起节点时触发',
          template:
            "onExpand(...args) {\n  // 展开/收起节点时触发\n  console.log('onExpand', ...args)\n}",
        },
        {
          name: 'onLoad',
          description: '节点加载完毕时触发',
          template:
            "onLoad(...args) {\n  // 节点加载完毕时触发\n  console.log('onLoad', ...args)\n}",
        },
        {
          name: 'onRightClick',
          description: '响应右键点击',
          template:
            "onRightClick(...args) {\n  // 响应右键点击\n  console.log('onRightClick', ...args)\n}",
        },
        {
          name: 'onSelect',
          description: '点击树节点触发',
          template:
            "onSelect(...args) {\n  // 点击树节点触发\n  console.log('onSelect', ...args)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: '树形控件',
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
