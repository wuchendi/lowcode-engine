import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (tree-v2); see https://element-plus.org/zh-CN/component/tree-v2.html
const meta = {
  componentName: 'ElTreeV2',
  title: {
    type: 'i18n',
    'zh-CN': '虚拟化树形控件beta',
    'en-US': 'Virtualized Tree',
  },
  description: {
    type: 'i18n',
    'zh-CN': '不论你的数据量多大，虚拟树都能毫无压力地处理。',
    'en-US':
      'Tree view with blazing fast scrolling performance for any amount of data',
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
  docUrl: 'https://element-plus.org/zh-CN/component/tree-v2.html',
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
        name: 'highlightCurrent',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否高亮当前选中节点',
            'en-US': 'highlightCurrent',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否高亮当前选中节点',
            'en-US': 'whether current node is highlighted',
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
              '是否在点击节点的时候展开或者收缩节点， 默认值为 true，如果为 false，则只有点箭头图标的时候才会展开或者收缩节点',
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
              '是否在点击节点的时候选中节点，默认值为 false，即只有在点击复选框时才会选中节点',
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
            'zh-CN': '点击叶节点(最后一个子节点)时是否检查或取消节点',
            'en-US':
              'whether to check or uncheck node when clicking on leaf node (last children).',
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
        name: 'filterMethod',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '对树节点进行筛选时执行的方法',
            'en-US': 'filterMethod',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '对树节点进行筛选时执行的方法，返回 true 表示这个节点可以显示，返回 false 则表示这个节点会被隐藏',
            'en-US':
              'this function will be executed on each node when use filter method. if return false, tree node will be hidden.',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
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
        defaultValue: 16,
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
        name: 'itemSize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义树节点的高度',
            'en-US': 'Custom tree node height',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义树节点的高度',
            'en-US': 'custom tree node height',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 26,
      },
      {
        name: 'scrollbarAlwaysOn',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '总是显示滚动条',
            'en-US': 'Always show scrollbar',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '总是显示滚动条',
            'en-US': 'always show scrollbar',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'height',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'tree 的高度',
            'en-US': 'Height of the tree',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'tree 的高度',
            'en-US': 'height of the tree',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 200,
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
          name: 'onNodeDrop',
          description: {
            type: 'i18n',
            'zh-CN': '拖放到节点时触发器',
            'en-US': 'triggers when drag something and drop on a node',
          },
          template:
            "onNodeDrop(extParams) {\n  // triggers when drag something and drop on a node\n  console.log('onNodeDrop', extParams)\n}",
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
        'zh-CN': '虚拟化树形控件beta',
        'en-US': 'Virtualized Tree',
      },
      screenshot: './screenshots/tree-v2.webp',
      schema: {
        componentName: 'ElTreeV2',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
