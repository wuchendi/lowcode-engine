import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (tree-select); see https://antdv.com/components/tree-select-cn
const meta = {
  componentName: 'ATreeSelect',
  title: {
    type: 'i18n',
    'zh-CN': '树选择',
    'en-US': 'TreeSelect',
  },
  description: {
    type: 'i18n',
    'zh-CN': '树型选择控件。',
    'en-US': 'Tree selection control.',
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
        name: 'allowClear',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '显示清除按钮',
            'en-US': 'Whether allow clear',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '显示清除按钮',
            'en-US': 'Whether allow clear',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'defaultValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定默认选中的条目',
            'en-US': 'defaultValue',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指定默认选中的条目',
            'en-US': 'To set the initial selected treeNode(s).',
          },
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
        name: 'popupClassName',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'popupClassName',
            'en-US': 'ClassName of dropdown menu',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '下拉菜单的 className 属性',
            'en-US': 'className of dropdown menu',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'dropdownMatchSelectWidth',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '下拉菜单和选择器同宽',
            'en-US': 'dropdownMatchSelectWidth',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '下拉菜单和选择器同宽。默认将设置 min-width，当值小于选择框宽度时会被忽略。false 时会关闭虚拟滚动',
            'en-US':
              'Determine whether the dropdown menu and the select input are the same width. Default set min-width same as input. Will ignore when value less than select width. false will disable virtual scroll',
          },
        },
        setter: [
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'BoolSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'dropdownStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '下拉菜单的样式',
            'en-US': 'dropdownStyle',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '下拉菜单的样式',
            'en-US': 'To set the style of the dropdown menu',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'fieldNames',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'fieldNames',
            'en-US': 'Replace the label',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '替换 treeNode 中 label,value,children 字段为 treeData 中对应的字段',
            'en-US':
              'Replace the label,value and children fields in treeNode with the corresponding fields in treeData',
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
            'zh-CN': '是否根据输入项进行筛选',
            'en-US': 'filterTreeNode',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '是否根据输入项进行筛选，默认用 treeNodeFilterProp 的值作为要筛选的 TreeNode 的属性值',
            'en-US':
              'Whether to filter treeNodes by input value. The value of treeNodeFilterProp is used for filtering by default.',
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
        name: 'getPopupContainer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '菜单渲染父节点',
            'en-US': 'getPopupContainer',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '菜单渲染父节点。默认渲染到 body 上，如果你遇到菜单滚动定位问题，试试修改为滚动的区域，并相对其定位。',
            'en-US':
              'To set the container of the dropdown menu. The default is to create a div element in body, you can reset it to the scrolling area and make a relative reposition.',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'labelInValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'labelInValue',
            'en-US': 'labelInValue',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '是否把每个选项的 label 包装到 value 中，会把 value 类型从 string 变为 {value: string, label: VNode, halfChecked(treeCheckStrictly 时有效): string[] } 的格式',
            'en-US':
              'whether to embed label in value, turn the format of value from string to {value: string, label: VNode, halfChecked: string[]}',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'listHeight',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '弹窗滚动高度',
            'en-US': 'Config popup height',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置弹窗滚动高度',
            'en-US': 'Config popup height',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 256,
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
            'en-US': 'Load data asynchronously.',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'maxTagCount',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '最多显示多少个 tag',
            'en-US': 'maxTagCount',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '最多显示多少个 tag',
            'en-US': 'Max tag count to show',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'maxTagPlaceholder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '隐藏 tag 时显示的内容',
            'en-US': 'maxTagPlaceholder',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '隐藏 tag 时显示的内容',
            'en-US': 'Placeholder for not showing tags',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'multiple',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '支持多选',
            'en-US': 'Support multiple or not',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '支持多选（当设置 treeCheckable 时自动变为 true）',
            'en-US':
              'Support multiple or not, will be true when enable treeCheckable.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'notFoundContent',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当下拉列表为空时显示的内容',
            'en-US': 'notFoundContent',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当下拉列表为空时显示的内容',
            'en-US': 'Specify content to show when no result matches',
          },
        },
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
        supportVariable: true,
      },
      {
        name: 'placeholder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选择框默认文字',
            'en-US': 'placeholder',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选择框默认文字',
            'en-US': 'Placeholder of the select input',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'placement',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选择框弹出的位置',
            'en-US': 'placement',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选择框弹出的位置',
            'en-US': 'The position where the selection box pops up',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'bottomLeft',
                value: 'bottomLeft',
              },
              {
                title: 'bottomRight',
                value: 'bottomRight',
              },
              {
                title: 'topLeft',
                value: 'topLeft',
              },
              {
                title: 'topRight',
                value: 'topRight',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'bottomLeft',
      },
      {
        name: 'replaceFields',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'replaceFields',
            'en-US': 'Replace the label',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '替换 treeNode 中 label,value,key,children 字段为 treeData 中对应的字段',
            'en-US':
              'Replace the label,value, key and children fields in treeNode with the corresponding fields in treeData',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'searchPlaceholder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '搜索框默认文字',
            'en-US': 'searchPlaceholder',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '搜索框默认文字',
            'en-US': 'Placeholder of the search input',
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
      {
        name: 'v-model:searchValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '搜索框的值',
            'en-US': 'v-model:searchValue',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '搜索框的值，可以通过 search 事件获取用户输入',
            'en-US': 'work with search event to make search value controlled.',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'showCheckedStrategy',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '定义选中项回填的方式',
            'en-US': 'showCheckedStrategy',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '定义选中项回填的方式。TreeSelect.SHOW_ALL: 显示所有选中节点(包括父节点). TreeSelect.SHOW_PARENT: 只显示父节点(当父节点下所有子节点都选中时). 默认只显示子节点.',
            'en-US':
              'The way show selected item in box. **Default:** just show child nodes. **TreeSelect.SHOW_ALL:** show all checked treeNodes (include parent treeNode). **TreeSelect.SHOW_PARENT:** show checked treeNodes (just show parent treeNode).',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'showSearch',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '在下拉中显示搜索框',
            'en-US': 'showSearch',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '在下拉中显示搜索框(仅在单选模式下生效)',
            'en-US':
              'Whether to display a search input in the dropdown menu(valid only in the single mode)',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选择框大小',
            'en-US': 'size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选择框大小，可选 large small',
            'en-US':
              'To set the size of the select input, options: large small',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'default',
      },
      {
        name: 'status',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '校验状态',
            'en-US': 'Validation status',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置校验状态',
            'en-US': 'Set validation status',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'error',
                value: 'error',
              },
              {
                title: 'warning',
                value: 'warning',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'suffixIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义的选择框后缀图标',
            'en-US': 'The custom suffix icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义的选择框后缀图标',
            'en-US': 'The custom suffix icon',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'antd',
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
        name: 'tagRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义 tag 内容',
            'en-US': 'tagRender',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义 tag 内容，多选时生效',
            'en-US': 'Customize tag render when multiple',
          },
        },
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
        supportVariable: true,
      },
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义标题',
            'en-US': 'Custom title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义标题',
            'en-US': 'custom title',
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
      {
        name: 'treeCheckable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '显示 checkbox',
            'en-US': 'treeCheckable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '显示 checkbox',
            'en-US': 'Whether to show checkbox on the treeNodes',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'treeCheckStrictly',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'treeCheckStrictly',
            'en-US': 'treeCheckStrictly',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'checkable 状态下节点选择完全受控（父子节点选中状态不再关联），会使得 labelInValue 强制为 true',
            'en-US':
              'Whether to check nodes precisely (in the checkable mode), means parent and child nodes are not associated, and it will make labelInValue be true',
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
            'en-US': 'Data of the treeNodes',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'treeNodes 数据，如果设置则不需要手动构造 TreeNode 节点（value 在整个树范围内唯一）',
            'en-US':
              'Data of the treeNodes, manual construction work is no longer needed if this property has been set(ensure the Uniqueness of each value)',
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
                    '() => ({"value":Math.random().toString(36).slice(2, 8),"label":"节点"})',
                },
                props: {
                  config: {
                    items: [
                      {
                        name: 'value',
                        title: {
                          type: 'i18n',
                          'zh-CN': '值',
                          'en-US': 'Value',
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
        name: 'treeDataSimpleMode',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'treeDataSimpleMode',
            'en-US': 'treeDataSimpleMode',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '使用简单格式的 treeData，具体设置参考可设置的类型 (此时 treeData 应变为这样的数据结构: \\[{id:1, pId:0, value:\'1\', label:"test1",...},...], pId 是父节点的 id)',
            'en-US':
              "Enable simple mode of treeData. Changes the treeData schema to: \\[{id:1, pId:0, value:'1', title:\"test1\",...},...] where pId is parent node's id). It is possible to replace the default id and pId keys by providing object to treeDataSimpleMode",
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'treeDefaultExpandAll',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '默认展开所有树节点',
            'en-US': 'treeDefaultExpandAll',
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
        name: 'treeDefaultExpandedKeys',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '默认展开的树节点',
            'en-US': 'Default expanded treeNodes',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '默认展开的树节点',
            'en-US': 'Default expanded treeNodes',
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
        name: 'v-model:treeExpandedKeys',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '展开的树节点',
            'en-US': 'Expanded keys',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置展开的树节点',
            'en-US': 'Set expanded keys',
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
        name: 'treeIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'treeIcon',
            'en-US': 'treeIcon',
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
        name: 'treeLine',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否展示线条样式',
            'en-US': 'Show the line',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否展示线条样式，请参考 Tree - showLine',
            'en-US': 'Show the line. Ref Tree - showLine',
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
        name: 'treeLoadedKeys',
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
              '(Controlled) Set loaded tree nodes, work with loadData only',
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
        name: 'treeNodeFilterProp',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'treeNodeFilterProp',
            'en-US': 'treeNodeFilterProp',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入项过滤对应的 treeNode 属性',
            'en-US':
              'Will be used for filtering if filterTreeNode returns true',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'value',
      },
      {
        name: 'treeNodeLabelProp',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '作为显示的 prop 设置',
            'en-US': 'treeNodeLabelProp',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '作为显示的 prop 设置',
            'en-US': 'Will render as content of select',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'v-model:value',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定当前选中的条目',
            'en-US': 'v-model:value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指定当前选中的条目',
            'en-US': 'To set the current selected treeNode(s).',
          },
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
        name: 'virtual',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'false 时关闭虚拟滚动',
            'en-US': 'virtual',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置 false 时关闭虚拟滚动',
            'en-US': 'Disable virtual scroll when set to false',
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
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '选中树节点或输入值发生变化时调用此函数',
            'en-US':
              'A callback function, can be executed when selected treeNodes or input value change',
          },
          template:
            "onChange(extParams) {\n  // A callback function, can be executed when selected treeNodes or input value change\n  console.log('onChange', extParams)\n}",
        },
        {
          name: 'onDropdownVisibleChange',
          description: {
            type: 'i18n',
            'zh-CN': '展开下拉菜单的回调',
            'en-US': 'Called when dropdown open',
          },
          template:
            "onDropdownVisibleChange(extParams) {\n  // Called when dropdown open\n  console.log('onDropdownVisibleChange', extParams)\n}",
        },
        {
          name: 'onSearch',
          description: {
            type: 'i18n',
            'zh-CN': '文本框值变化时回调',
            'en-US':
              'A callback function, can be executed when the search input changes.',
          },
          template:
            "onSearch(extParams) {\n  // A callback function, can be executed when the search input changes.\n  console.log('onSearch', extParams)\n}",
        },
        {
          name: 'onSelect',
          description: {
            type: 'i18n',
            'zh-CN': '树节点被选中时调用',
            'en-US':
              'A callback function, can be executed when you select a treeNode.',
          },
          template:
            "onSelect(extParams) {\n  // A callback function, can be executed when you select a treeNode.\n  console.log('onSelect', extParams)\n}",
        },
        {
          name: 'onTreeExpand',
          description: {
            type: 'i18n',
            'zh-CN': '展开树节点时调用',
            'en-US':
              'A callback function, can be executed when treeNode expanded',
          },
          template:
            "onTreeExpand(extParams) {\n  // A callback function, can be executed when treeNode expanded\n  console.log('onTreeExpand', extParams)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {
      isContainer: true,
      noPlaceholder: true,
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '树选择',
        'en-US': 'TreeSelect',
      },
      screenshot: './screenshots/tree-select.webp',
      schema: {
        componentName: 'ATreeSelect',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
