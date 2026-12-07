import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (cascader); see https://antdv.com/components/cascader-cn
const meta = {
  componentName: 'ACascader',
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
  docUrl: 'https://antdv.com/components/cascader-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'allowClear',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否支持清除',
            'en-US': 'Whether allow clear',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否支持清除',
            'en-US': 'whether allow clear',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'autofocus',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自动获取焦点',
            'en-US': 'autofocus',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自动获取焦点',
            'en-US': 'get focus when component mounted',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'bordered',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否有边框',
            'en-US': 'Whether has border style',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否有边框',
            'en-US': 'Whether has border style',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'clearIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义的选择框清空图标',
            'en-US': 'The custom clear icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义的选择框清空图标',
            'en-US': 'The custom clear icon',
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
        name: 'changeOnSelect',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当此项为 true 时',
            'en-US': 'changeOnSelect',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '（单选时生效）当此项为 true 时，点选每级菜单选项值都会发生变化，具体见上面的演示',
            'en-US':
              '(Work on single select) change value on each selection if set to true, see above demo for details',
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
            'zh-CN': '默认的选中项',
            'en-US': 'defaultValue',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '默认的选中项',
            'en-US': 'defaultValue',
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
            'en-US': 'whether disabled select',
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
            'zh-CN':
              '选择后展示的渲染函数,可使用 #displayRender="{labels, selectedOptions}"',
            'en-US':
              'render function of displaying selected options, you can use #displayRender="{labels, selectedOptions}".',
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
        name: 'popupClassName',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义浮层类名',
            'en-US': 'popupClassName',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义浮层类名',
            'en-US': 'additional className of popup overlay',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'dropdownStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义浮层样式',
            'en-US': 'dropdownStyle',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义浮层样式',
            'en-US': 'additional style of popup overlay',
          },
        },
        setter: 'StringSetter',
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
        name: 'expandTrigger',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '次级菜单的展开方式',
            'en-US': 'expandTrigger',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '次级菜单的展开方式',
            'en-US': 'expand current item when click or hover',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'click',
                value: 'click',
              },
              {
                title: 'hover',
                value: 'hover',
              },
            ],
          },
        },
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
            'en-US': 'custom field name for label and value and children',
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
              '菜单渲染父节点。默认渲染到 body 上，如果你遇到菜单滚动定位问题，试试修改为滚动的区域，并相对其定位。',
            'en-US':
              'Parent Node which the selector should be rendered to. Default to body. When position issues happen, try to modify it into scrollable content and position it relative.',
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
        setter: 'FunctionSetter',
        supportVariable: true,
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
            'en-US': 'Specify content to show when no result matches.',
          },
        },
        setter: 'StringSetter',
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
            'en-US': 'set visible of cascader popup',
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
            'en-US': 'Data options of cascade',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '可选项数据源',
            'en-US': 'data options of cascade',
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
            'en-US': 'Input placeholder',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框占位文本',
            'en-US': 'input placeholder',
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
              '定义选中项回填的方式。Cascader.SHOW_CHILD: 只显示选中的子节点。Cascader.SHOW_PARENT: 只显示父节点（当父节点下所有子节点都选中时）。',
            'en-US':
              'The way show selected item in box. ** SHOW_CHILD: ** just show child treeNode. **Cascader.SHOW_PARENT:** just show parent treeNode (when all child treeNode under the parent treeNode are checked)',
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
        name: 'searchValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '搜索的值',
            'en-US': 'Search value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置搜索的值，需要与 showSearch 配合使用',
            'en-US': 'Set search value, Need work with showSearch',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'showSearch',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '在选择框中显示搜索框',
            'en-US': 'showSearch',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '在选择框中显示搜索框',
            'en-US': 'Whether show search input in single mode.',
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
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框大小',
            'en-US': 'Input size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框大小',
            'en-US': 'input size',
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
                title: 'default',
                value: 'default',
              },
              {
                title: 'small',
                value: 'small',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'default',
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
          {
            componentName: 'StringSetter',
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
        name: 'v-model:value',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定选中项',
            'en-US': 'Selected value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指定选中项',
            'en-US': 'selected value',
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
            'en-US': 'callback when finishing cascader select',
          },
          template:
            "onChange(extParams) {\n  // callback when finishing cascader select\n  console.log('onChange', extParams)\n}",
        },
        {
          name: 'onDropdownVisibleChange',
          description: {
            type: 'i18n',
            'zh-CN': '显示/隐藏浮层的回调',
            'en-US': 'callback when popup shown or hidden',
          },
          template:
            "onDropdownVisibleChange(extParams) {\n  // callback when popup shown or hidden\n  console.log('onDropdownVisibleChange', extParams)\n}",
        },
        {
          name: 'onSearch',
          description: {
            type: 'i18n',
            'zh-CN': '监听搜索，返回输入的值',
            'en-US': 'callback when input value change',
          },
          template:
            "onSearch(extParams) {\n  // callback when input value change\n  console.log('onSearch', extParams)\n}",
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
        componentName: 'ACascader',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
