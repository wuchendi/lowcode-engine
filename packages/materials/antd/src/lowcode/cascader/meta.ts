import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (cascader); see https://ant.design/components/cascader-cn
const meta = {
  componentName: 'Cascader',
  title: {
    type: 'i18n',
    'zh-CN': '级联选择',
    'en-US': 'Cascader',
  },
  description: {
    type: 'i18n',
    'zh-CN': '级联选择框。',
    'en-US': 'Cascade selection box.',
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
  docUrl: 'https://ant.design/components/cascader-cn',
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
        defaultValue: true,
      },
      {
        name: 'changeOnSelect',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '单选时生效',
            'en-US': 'changeOnSelect',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '单选时生效（multiple 下始终都可以选择），点选每级菜单选项值都会发生变化。',
            'en-US':
              'Change value on each selection if set to true, see above demo for details',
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
            'zh-CN': '是否默认展示浮层',
            'en-US': 'defaultOpen',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否默认展示浮层',
            'en-US': 'Initial visible of cascader popup',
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
            'zh-CN': '默认的选中项',
            'en-US': 'Initial selected value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '默认的选中项',
            'en-US': 'Initial selected value',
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
            'zh-CN': '禁用',
            'en-US': 'Whether disabled select',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '禁用',
            'en-US': 'Whether disabled select',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'displayRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选择后展示的渲染函数',
            'en-US': 'displayRender',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选择后展示的渲染函数',
            'en-US': 'The render function of displaying selected options',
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
        name: 'tagRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'tagRender',
            'en-US': 'tagRender',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义 tag 内容 render，仅在多选时生效',
            'en-US': 'Custom render function for tags in multiple mode',
          },
        },
        setter: [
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
        name: 'expandIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义次级菜单展开图标',
            'en-US': 'expandIcon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义次级菜单展开图标',
            'en-US': 'Customize the current item expand icon',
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
        name: 'expandTrigger',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '次级菜单的展开方式',
            'en-US': 'expandTrigger',
          },
          tip: {
            type: 'i18n',
            'zh-CN': "次级菜单的展开方式，可选 'click' 和 'hover'",
            'en-US':
              'expand current item when click or hover, one of click hover',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'click',
      },
      {
        name: 'fieldNames',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'fieldNames',
            'en-US': 'fieldNames',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义 options 中 label value children 的字段',
            'en-US': 'Custom field name for label and value and children',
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
              'Parent Node which the selector should be rendered to. Default to body. When position issues happen, try to modify it into scrollable content and position it relative. example',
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
            'zh-CN': '用于动态加载选项',
            'en-US': 'To load option lazily',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '用于动态加载选项，无法与 showSearch 一起使用',
            'en-US':
              'To load option lazily, and it cannot work with showSearch',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'loadingIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义的加载图标',
            'en-US': 'Customize the loading icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义的加载图标',
            'en-US': 'Customize the loading icon',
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
            'zh-CN': '控制浮层显隐',
            'en-US': 'Visible of cascader popup',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '控制浮层显隐',
            'en-US': 'Set visible of cascader popup',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'options',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '可选项数据源',
            'en-US': 'options',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '可选项数据源',
            'en-US': 'The data options of cascade',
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
                    '() => ({"label":"选项","value":Math.random().toString(36).slice(2, 8)})',
                },
                props: {
                  config: {
                    items: [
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
        name: 'placeholder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框占位文本',
            'en-US': 'The input placeholder',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框占位文本',
            'en-US': 'The input placeholder',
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
            'zh-CN': '浮层预设位置',
            'en-US': 'placement',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '浮层预设位置',
            'en-US': 'Use preset popup align config from builtinPlacements',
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
        name: 'showSearch',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '在选择框中显示搜索框',
            'en-US': 'Whether show search input',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '在选择框中显示搜索框',
            'en-US': 'Whether show search input',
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
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框大小',
            'en-US': 'The input size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框大小',
            'en-US': 'The input size',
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
        defaultValue: 'medium',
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
        name: 'value',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定选中项',
            'en-US': 'The selected value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指定选中项',
            'en-US': 'The selected value',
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
        name: 'multiple',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '支持多选节点',
            'en-US': 'Support multiple or not',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '支持多选节点',
            'en-US': 'Support multiple or not',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'removeIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义的多选框清除图标',
            'en-US': 'The custom remove icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义的多选框清除图标',
            'en-US': 'The custom remove icon',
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
              '定义选中项回填的方式（仅在 multiple 为 true 时生效）。Cascader.SHOW_CHILD: 只显示选中的子节点。Cascader.SHOW_PARENT: 只显示父节点（当父节点下所有子节点都选中时）。',
            'en-US':
              'The way to show selected items in the box (only effective when multiple is true). Cascader.SHOW_CHILD: just show child treeNode. Cascader.SHOW_PARENT: just show parent treeNode (when all child treeNode under the parent treeNode are checked)',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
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
        defaultValue: 'SHOW_PARENT',
      },
      {
        name: 'optionRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义渲染下拉选项',
            'en-US': 'optionRender',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义渲染下拉选项',
            'en-US': 'Customize the rendering dropdown options',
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
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '选择完成后的回调',
            'en-US': 'Callback when finishing cascader select',
          },
          template:
            "onChange(...args) {\n  // Callback when finishing cascader select\n  console.log('onChange', ...args)\n}",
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
            'zh-CN': '显示/隐藏浮层的回调',
            'en-US': 'Callback when popup shown or hidden',
          },
          template:
            "onOpenChange(...args) {\n  // Callback when popup shown or hidden\n  console.log('onOpenChange', ...args)\n}",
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
        'zh-CN': '级联选择',
        'en-US': 'Cascader',
      },
      screenshot: './screenshots/cascader.webp',
      schema: {
        componentName: 'Cascader',
        props: {
          style: {
            width: '200px',
          },
          options: [
            {
              label: '选项一',
              value: 'a',
            },
            {
              label: '选项二',
              value: 'b',
            },
          ],
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
