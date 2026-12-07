import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (tree); see https://element-plus.org/zh-CN/component/tree.html
const meta = {
  componentName: 'ElTree',
  title: {
    type: 'i18n',
    'zh-CN': '树形控件',
    'en-US': 'Tree',
  },
  description: {
    type: 'i18n',
    'zh-CN': '用清晰的层级结构展示信息，可展开或折叠。',
    'en-US': 'Display a set of data with hierarchies.',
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
  docUrl: 'https://element-plus.org/zh-CN/component/tree.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'data',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '展示数据',
            'en-US': 'Tree data',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '展示数据',
            'en-US': 'tree data',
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
                    '() => ({"id":Math.random().toString(36).slice(2, 8),"label":"节点"})',
                },
                props: {
                  config: {
                    items: [
                      {
                        name: 'id',
                        title: {
                          type: 'i18n',
                          'zh-CN': '唯一标识',
                          'en-US': 'Key',
                        },
                        setter: [
                          {
                            componentName: 'StringSetter',
                          },
                          {
                            componentName: 'NumberSetter',
                          },
                        ],
                        isRequired: true,
                      },
                      {
                        name: 'label',
                        title: {
                          type: 'i18n',
                          'zh-CN': '文本',
                          'en-US': 'Label',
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
        name: 'emptyText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '内容为空的时候展示的文本',
            'en-US': 'emptyText',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '内容为空的时候展示的文本',
            'en-US': 'text displayed when data is void',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'nodeKey',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'nodeKey',
            'en-US': 'nodeKey',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '每个树节点用来作为唯一标识的属性，整棵树应该是唯一的',
            'en-US':
              'unique identity key name for nodes, its value should be unique across the whole tree',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'props',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '配置选项',
            'en-US': 'Configuration options',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '配置选项，具体看下表',
            'en-US': 'configuration options, see the following table',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'renderAfterExpand',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'renderAfterExpand',
            'en-US': 'renderAfterExpand',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在第一次展开某个树节点后才渲染其子节点',
            'en-US':
              'whether to render child nodes only after a parent node is expanded for the first time',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'load',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '加载子树数据的方法',
            'en-US': 'load',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '加载子树数据的方法，仅当 lazy 属性为true 时生效',
            'en-US':
              'method for loading subtree data, only works when lazy is true',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'renderContent',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'renderContent',
            'en-US': 'renderContent',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '树节点的内容区的渲染 Function',
            'en-US': 'render function for tree node',
          },
        },
        setter: [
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
        name: 'highlightCurrent',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否高亮当前选中节点',
            'en-US': 'highlightCurrent',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否高亮当前选中节点，默认值是 false。',
            'en-US': 'whether current node is highlighted',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'defaultExpandAll',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否默认展开所有节点',
            'en-US': 'defaultExpandAll',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否默认展开所有节点',
            'en-US': 'whether to expand all nodes by default',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'expandOnClickNode',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'expandOnClickNode',
            'en-US': 'expandOnClickNode',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '是否在点击节点的时候展开或者收缩节点， 默认值为 true，如果为 false，则只有点箭头图标的时候才会展开或者收缩节点。',
            'en-US':
              'whether to expand or collapse node when clicking on the node, if false, then expand or collapse node only when clicking on the arrow icon.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'checkOnClickNode',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否在点击节点的时候选中节点',
            'en-US': 'checkOnClickNode',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '是否在点击节点的时候选中节点，默认值为 false，即只有在点击复选框时才会选中节点。',
            'en-US':
              'whether to check or uncheck node when clicking on the node, if false, the node can only be checked or unchecked by clicking on the checkbox.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'checkOnClickLeaf',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '点击叶节点',
            'en-US': 'checkOnClickLeaf',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '点击叶节点(最后一个子节点)时是否选中或取消选中节点。',
            'en-US':
              'whether to check or uncheck node when clicking on leaf node (last children).',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'autoExpandParent',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'autoExpandParent',
            'en-US': 'autoExpandParent',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '展开子节点的时候是否自动展开父节点',
            'en-US':
              'whether to expand father node when a child node is expanded',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'defaultExpandedKeys',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'defaultExpandedKeys',
            'en-US': 'defaultExpandedKeys',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '默认展开的节点的 key 的数组',
            'en-US': 'array of keys of initially expanded nodes',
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
        name: 'showCheckbox',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '节点是否可被选择',
            'en-US': 'Whether node is selectable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '节点是否可被选择',
            'en-US': 'whether node is selectable',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'checkStrictly',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '在显示复选框的情况下',
            'en-US': 'checkStrictly',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '在显示复选框的情况下，是否严格的遵循父子不互相关联的做法，默认为 false',
            'en-US':
              'whether checked state of a node not affects its father and child nodes when show-checkbox is true',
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
            'zh-CN': 'defaultCheckedKeys',
            'en-US': 'defaultCheckedKeys',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '默认勾选的节点的 key 的数组',
            'en-US': 'array of keys of initially checked nodes',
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
        name: 'currentNodeKey',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前选中的节点',
            'en-US': 'currentNodeKey',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前选中的节点',
            'en-US': 'key of initially selected node',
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
        name: 'filterNodeMethod',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '对树节点进行筛选时执行的方法',
            'en-US': 'filterNodeMethod',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '对树节点进行筛选时执行的方法，返回 false 则表示这个节点会被隐藏',
            'en-US':
              'this function will be executed on each node when use filter method. if return false, tree node will be hidden.',
          },
        },
        setter: [
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'accordion',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'accordion',
            'en-US': 'accordion',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否每次只打开一个同级树节点展开',
            'en-US':
              'whether only one node among the same level can be expanded at one time',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'indent',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '相邻级节点间的水平缩进',
            'en-US': 'indent',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '相邻级节点间的水平缩进，单位为像素',
            'en-US':
              'horizontal indentation of nodes in adjacent levels in pixels',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 18,
      },
      {
        name: 'icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义树节点图标组件',
            'en-US': 'icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义树节点图标组件',
            'en-US': 'custom tree node icon component',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'lazy',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否懒加载子节点',
            'en-US': 'lazy',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否懒加载子节点，需与 load 方法结合使用',
            'en-US': 'whether to lazy load leaf node, used with load attribute',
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
            'zh-CN': '是否开启拖拽节点功能',
            'en-US': 'draggable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否开启拖拽节点功能',
            'en-US': 'whether enable tree nodes drag and drop',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'allowDrag',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'allowDrag',
            'en-US': 'allowDrag',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '判断节点能否被拖拽如果返回 false ，节点不能被拖动',
            'en-US':
              'this function will be executed before dragging a node. If false is returned, the node can not be dragged',
          },
        },
        setter: [
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'allowDrop',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'allowDrop',
            'en-US': 'allowDrop',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '拖拽时判定目标节点能否成为拖动目标位置。如果返回 false ，拖动节点不能被拖放到目标节点。 type 参数有三种情况：&#39;prev&#39;、&#39;inner&#39; 和 &#39;next&#39;，分别表示放置在目标节点前、插入至目标节点和放置在目标节点后',
            'en-US':
              "this function will be executed before the dragging node is dropped. If false is returned, the dragging node can not be dropped at the target node. type has three possible values: 'prev' (inserting the dragging node before the target node), 'inner' (inserting the dragging node to the target node) and 'next' (inserting the dragging node after the target node)",
          },
        },
        setter: [
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'empty',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当数据为空时自定义的内容',
            'en-US': 'empty',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当数据为空时自定义的内容',
            'en-US': 'custom content when data is empty',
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
          name: 'onNodeClick',
          description: {
            type: 'i18n',
            'zh-CN': '当节点被点击的时候触发',
            'en-US': 'triggers when a node is clicked',
          },
          template:
            "onNodeClick(extParams) {\n  // triggers when a node is clicked\n  console.log('onNodeClick', extParams)\n}",
        },
        {
          name: 'onNodeContextmenu',
          description: {
            type: 'i18n',
            'zh-CN': '当某一节点被鼠标右键点击时会触发该事件',
            'en-US': 'triggers when a node is clicked by right button',
          },
          template:
            "onNodeContextmenu(extParams) {\n  // triggers when a node is clicked by right button\n  console.log('onNodeContextmenu', extParams)\n}",
        },
        {
          name: 'onCheckChange',
          description: {
            type: 'i18n',
            'zh-CN': '当复选框被点击的时候触发',
            'en-US': 'triggers when the selected state of the node changes',
          },
          template:
            "onCheckChange(extParams) {\n  // triggers when the selected state of the node changes\n  console.log('onCheckChange', extParams)\n}",
        },
        {
          name: 'onCheck',
          description: {
            type: 'i18n',
            'zh-CN': '点击节点复选框之后触发',
            'en-US': 'triggers after clicking the checkbox of a node',
          },
          template:
            "onCheck(extParams) {\n  // triggers after clicking the checkbox of a node\n  console.log('onCheck', extParams)\n}",
        },
        {
          name: 'onCurrentChange',
          description: {
            type: 'i18n',
            'zh-CN': '当前选中节点变化时触发的事件',
            'en-US': 'triggers when current node changes',
          },
          template:
            "onCurrentChange(extParams) {\n  // triggers when current node changes\n  console.log('onCurrentChange', extParams)\n}",
        },
        {
          name: 'onNodeExpand',
          description: {
            type: 'i18n',
            'zh-CN': '节点被展开时触发的事件',
            'en-US': 'triggers when current node open',
          },
          template:
            "onNodeExpand(extParams) {\n  // triggers when current node open\n  console.log('onNodeExpand', extParams)\n}",
        },
        {
          name: 'onNodeCollapse',
          description: {
            type: 'i18n',
            'zh-CN': '节点被关闭时触发的事件',
            'en-US': 'triggers when current node close',
          },
          template:
            "onNodeCollapse(extParams) {\n  // triggers when current node close\n  console.log('onNodeCollapse', extParams)\n}",
        },
        {
          name: 'onNodeDragStart',
          description: {
            type: 'i18n',
            'zh-CN': '节点开始拖拽时触发的事件',
            'en-US': 'triggers when dragging starts',
          },
          template:
            "onNodeDragStart(extParams) {\n  // triggers when dragging starts\n  console.log('onNodeDragStart', extParams)\n}",
        },
        {
          name: 'onNodeDragEnter',
          description: {
            type: 'i18n',
            'zh-CN': '拖拽进入其他节点时触发的事件',
            'en-US': 'triggers when the dragging node enters another node',
          },
          template:
            "onNodeDragEnter(extParams) {\n  // triggers when the dragging node enters another node\n  console.log('onNodeDragEnter', extParams)\n}",
        },
        {
          name: 'onNodeDragLeave',
          description: {
            type: 'i18n',
            'zh-CN': '拖拽离开某个节点时触发的事件',
            'en-US': 'triggers when the dragging node leaves a node',
          },
          template:
            "onNodeDragLeave(extParams) {\n  // triggers when the dragging node leaves a node\n  console.log('onNodeDragLeave', extParams)\n}",
        },
        {
          name: 'onNodeDragOver',
          description: {
            type: 'i18n',
            'zh-CN': '在拖拽节点时触发的事件（类似浏览器的 mouseover 事件）',
            'en-US':
              'triggers when dragging over a node (like mouseover event)',
          },
          template:
            "onNodeDragOver(extParams) {\n  // triggers when dragging over a node (like mouseover event)\n  console.log('onNodeDragOver', extParams)\n}",
        },
        {
          name: 'onNodeDragEnd',
          description: {
            type: 'i18n',
            'zh-CN': '拖拽结束时（可能未成功）触发的事件',
            'en-US': 'triggers when dragging ends',
          },
          template:
            "onNodeDragEnd(extParams) {\n  // triggers when dragging ends\n  console.log('onNodeDragEnd', extParams)\n}",
        },
        {
          name: 'onNodeDrop',
          description: {
            type: 'i18n',
            'zh-CN': '拖拽成功完成时触发的事件',
            'en-US': 'triggers after the dragging node is dropped',
          },
          template:
            "onNodeDrop(extParams) {\n  // triggers after the dragging node is dropped\n  console.log('onNodeDrop', extParams)\n}",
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
        componentName: 'ElTree',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
