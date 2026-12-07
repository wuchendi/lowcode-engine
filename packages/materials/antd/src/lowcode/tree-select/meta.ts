import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (tree-select); see https://ant.design/components/tree-select-cn
const meta = {
  componentName: 'TreeSelect',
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
  docUrl: 'https://ant.design/components/tree-select-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'allowClear',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示清除按钮',
            'en-US': 'allowClear',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示清除按钮',
            'en-US': 'Whether to show a clear button',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'defaultOpen',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否默认展开下拉菜单',
            'en-US': 'defaultOpen',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否默认展开下拉菜单',
            'en-US': 'Initial open state of dropdown',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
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
            'en-US': 'To set the initial selected treeNode(s)',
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
        name: 'popupMatchSelectWidth',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '下拉菜单和选择器同宽',
            'en-US': 'popupMatchSelectWidth',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '下拉菜单和选择器同宽。默认将设置 min-width，当值小于选择框宽度时会被忽略。false 时会关闭虚拟滚动',
            'en-US':
              'Determine whether the popup menu and the select input are the same width. Default set min-width same as input. Will ignore when value less than select width. false will disable virtual scroll',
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
        defaultValue: true,
      },
      {
        name: 'popupRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义下拉框内容',
            'en-US': 'Customize dropdown content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义下拉框内容',
            'en-US': 'Customize dropdown content',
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
        name: 'fieldNames',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'fieldNames',
            'en-US': 'Customize node label',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义节点 label、value、children 的字段',
            'en-US': 'Customize node label, value, children field name',
          },
        },
        setter: 'JsonSetter',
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
              '菜单渲染父节点。默认渲染到 body 上，如果你遇到菜单滚动定位问题，试试修改为滚动的区域，并相对其定位。示例',
            'en-US':
              'To set the container of the dropdown menu. The default is to create a div element in body, you can reset it to the scrolling area and make a relative reposition. example',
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
              '是否把每个选项的 label 包装到 value 中，会把 value 类型从 string 变为 {value: string, label: ReactNode, halfChecked: boolean(选项列表是否为半选状态，并且不会展示到值中) } 的格式',
            'en-US':
              'Whether to embed label in value, turn the format of value from string to {value: string, label: ReactNode, halfChecked: boolean (Is the option list in a semi selected state and not displayed in the values)}',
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
            'zh-CN':
              '异步加载数据。在过滤时不会调用以防止网络堵塞，可参考 FAQ 获得更多内容',
            'en-US':
              'Load data asynchronously. Will not load when filtering. Check FAQ for more info',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'maxCount',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'maxCount',
            'en-US': 'maxCount',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              "指定可选中的最多 items 数量，仅在 multiple=true 时生效。如果此时 (showCheckedStrategy = 'SHOW_ALL' 且未开启 treeCheckStrictly)，或使用 showCheckedStrategy = 'SHOW_PARENT'，则maxCount无效。",
            'en-US':
              "The maximum number of items that can be selected. Only takes effect when multiple=true. If (showCheckedStrategy = 'SHOW_ALL' and treeCheckStrictly is disabled) or showCheckedStrategy = 'SHOW_PARENT' is used, maxCount will not take effect.",
          },
        },
        setter: 'NumberSetter',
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
            'zh-CN': '最多显示多少个 tag，响应式模式会对性能产生损耗',
            'en-US':
              'Max tag count to show. responsive will cost render performance',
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
        setter: [
          {
            componentName: 'StringSetter',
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
      },
      {
        name: 'maxTagTextLength',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '最大显示的 tag 文本长度',
            'en-US': 'maxTagTextLength',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '最大显示的 tag 文本长度',
            'en-US': 'Max tag text length to show',
          },
        },
        setter: 'NumberSetter',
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
              'Support multiple or not, will be true when enable treeCheckable',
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
        name: 'open',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否展开下拉菜单',
            'en-US': 'open',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否展开下拉菜单',
            'en-US': 'Controlled open state of dropdown',
          },
        },
        setter: 'BoolSetter',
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
        name: 'prefix',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义前缀',
            'en-US': 'The custom prefix',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义前缀',
            'en-US': 'The custom prefix',
          },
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
        name: 'showCheckedStrategy',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'showCheckedStrategy',
            'en-US': 'showCheckedStrategy',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '配置 treeCheckable 时，定义选中项回填的方式。TreeSelect.SHOW_ALL: 显示所有选中节点(包括父节点)。TreeSelect.SHOW_PARENT: 只显示父节点(当父节点下所有子节点都选中时)。 默认只显示子节点',
            'en-US':
              'The way show selected item in box when treeCheckable set. **Default:** just show child nodes. **TreeSelect.SHOW_ALL:** show all checked treeNodes (include parent treeNode). **TreeSelect.SHOW_PARENT:** show checked treeNodes (just show parent treeNode)',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'SHOW_ALL',
                value: 'SHOW_ALL',
              },
              {
                title: 'SHOW_PARENT',
                value: 'SHOW_PARENT',
              },
              {
                title: 'SHOW_CHILD',
                value: 'SHOW_CHILD',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'SHOW_CHILD',
      },
      {
        name: 'showSearch',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否支持搜索框',
            'en-US': 'Support search or not',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否支持搜索框',
            'en-US': 'Support search or not',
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
            'zh-CN': '选择框大小',
            'en-US': 'To set the size of the select input',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'large',
                value: 'large',
              },
              {
                title: 'medium',
                value: 'medium',
              },
              {
                title: 'small',
                value: 'small',
              },
            ],
          },
        },
        supportVariable: true,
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
        name: 'suffix',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义的选择框后缀',
            'en-US': 'The custom suffix',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '自定义的选择框后缀。以防止后缀被用于其他交互，替换的后缀默认不会响应展开、收缩事件，可以通过添加 pointer-events: none 样式透传。',
            'en-US':
              'The custom suffix. Custom suffixes will not respond to clicks to open, because the replaced suffix may be designed for other interactions. You can use pointer-events: none style to bypass',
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
            'en-US': 'Customize collapse/expand icon of tree node',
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
        name: 'treeCheckable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '显示 Checkbox',
            'en-US': 'treeCheckable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '显示 Checkbox',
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
                    '() => ({"value":Math.random().toString(36).slice(2, 8),"title":"节点"})',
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
                        name: 'title',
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
              '使用简单格式的 treeData，具体设置参考可设置的类型 (此时 treeData 应变为这样的数据结构: \\[{id:1, pId:0, value:\'1\', title:"test1",...},...]， pId 是父节点的 id)',
            'en-US':
              "Enable simple mode of treeData. Changes the treeData schema to: \\[{id:1, pId:0, value:'1', title:\"test1\",...},...] where pId is parent node's id). It is possible to replace the default id and pId keys by providing object to treeDataSimpleMode",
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
        name: 'treeExpandAction',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'treeExpandAction',
            'en-US': 'treeExpandAction',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '点击节点 title 时的展开逻辑，可选：false | click | doubleClick',
            'en-US':
              'Tree title open logic when click, optional: false | click | doubleClick',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'BoolSetter',
          },
        ],
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'treeExpandedKeys',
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
        name: 'treeTitleRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义渲染节点',
            'en-US': 'treeTitleRender',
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
        name: 'value',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定当前选中的条目',
            'en-US': 'value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指定当前选中的条目',
            'en-US': 'To set the current selected treeNode(s)',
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
        name: 'variant',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '形态变体',
            'en-US': 'Variants of selector',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '形态变体',
            'en-US': 'Variants of selector',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'outlined',
                value: 'outlined',
              },
              {
                title: 'borderless',
                value: 'borderless',
              },
              {
                title: 'filled',
                value: 'filled',
              },
              {
                title: 'underlined',
                value: 'underlined',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'outlined',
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
            'zh-CN': '选中树节点时调用此函数',
            'en-US':
              'A callback function, can be executed when selected treeNodes or input value change',
          },
          template:
            "onChange(...args) {\n  // A callback function, can be executed when selected treeNodes or input value change\n  console.log('onChange', ...args)\n}",
        },
        {
          name: 'onClear',
          description: {
            type: 'i18n',
            'zh-CN': '清除内容时回调',
            'en-US': 'Called when clear',
          },
          template:
            "onClear(...args) {\n  // Called when clear\n  console.log('onClear', ...args)\n}",
        },
        {
          name: 'onOpenChange',
          description: {
            type: 'i18n',
            'zh-CN': '展开下拉菜单的回调',
            'en-US': 'Called when dropdown open',
          },
          template:
            "onOpenChange(...args) {\n  // Called when dropdown open\n  console.log('onOpenChange', ...args)\n}",
        },
        {
          name: 'onPopupScroll',
          description: {
            type: 'i18n',
            'zh-CN': '下拉列表滚动时的回调',
            'en-US': 'Called when dropdown scrolls',
          },
          template:
            "onPopupScroll(...args) {\n  // Called when dropdown scrolls\n  console.log('onPopupScroll', ...args)\n}",
        },
        {
          name: 'onSelect',
          description: {
            type: 'i18n',
            'zh-CN': '被选中时调用',
            'en-US':
              'A callback function, can be executed when you select a treeNode',
          },
          template:
            "onSelect(...args) {\n  // A callback function, can be executed when you select a treeNode\n  console.log('onSelect', ...args)\n}",
        },
        {
          name: 'onTreeExpand',
          description: {
            type: 'i18n',
            'zh-CN': '展示节点时调用',
            'en-US':
              'A callback function, can be executed when treeNode expanded',
          },
          template:
            "onTreeExpand(...args) {\n  // A callback function, can be executed when treeNode expanded\n  console.log('onTreeExpand', ...args)\n}",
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
        'zh-CN': '树选择',
        'en-US': 'TreeSelect',
      },
      screenshot: './screenshots/tree-select.webp',
      schema: {
        componentName: 'TreeSelect',
        props: {
          style: {
            width: '200px',
          },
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
