import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (select); see https://antdv.com/components/select-cn
const meta = {
  componentName: 'ASelect',
  title: {
    type: 'i18n',
    'zh-CN': '选择器',
    'en-US': 'Select',
  },
  description: {
    type: 'i18n',
    'zh-CN': '下拉选择器。',
    'en-US': 'Select component to select value from options.',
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
  docUrl: 'https://antdv.com/components/select-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'allowClear',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '支持清除',
            'en-US': 'Show clear button',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '支持清除',
            'en-US': 'Show clear button.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'autoClearSearchValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否在选中项后清空搜索框',
            'en-US': 'autoClearSearchValue',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '是否在选中项后清空搜索框，只在 mode 为 multiple 或 tags 时有效。',
            'en-US':
              'Whether the current search will be cleared on selecting an item. Only applies when mode is set to multiple or tags.',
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
            'zh-CN': '默认获取焦点',
            'en-US': 'Get focus by default',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '默认获取焦点',
            'en-US': 'Get focus by default',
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
            'zh-CN': '自定义的多选框清空图标',
            'en-US': 'The custom clear icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义的多选框清空图标',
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
        name: 'defaultActiveFirstOption',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否默认高亮第一个选项',
            'en-US': 'defaultActiveFirstOption',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否默认高亮第一个选项。',
            'en-US': 'Whether active first option by default',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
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
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用',
            'en-US': 'Whether disabled select',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用',
            'en-US': 'Whether disabled select',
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
        name: 'dropdownRender',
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
            componentName: 'JsonSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'dropdownStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '下拉菜单的 style 属性',
            'en-US': 'Style of dropdown menu',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '下拉菜单的 style 属性',
            'en-US': 'style of dropdown menu',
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
            'en-US': 'Customize node label',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义节点 label、value、options 的字段',
            'en-US': 'Customize node label, value, options field name',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'filterOption',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否根据输入项进行筛选',
            'en-US': 'If true',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '是否根据输入项进行筛选。当其为一个函数时，会接收 inputValue option 两个参数，当 option 符合筛选条件时，应返回 true，反之则返回 false。',
            'en-US':
              'If true, filter options by input, if function, filter options against it. The function will receive two arguments, inputValue and option, if the function returns true, the option will be included in the filtered set; Otherwise, it will be excluded.',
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
        defaultValue: true,
      },
      {
        name: 'filterSort',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '搜索时对筛选结果项的排序函数',
            'en-US': 'filterSort',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '搜索时对筛选结果项的排序函数, 类似Array.sort里的 compareFunction',
            'en-US':
              "Sort function for search options sorting, see Array.sort's compareFunction",
          },
        },
        setter: [
          {
            componentName: 'NumberSetter',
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
              'Parent Node which the selector should be rendered to. Default to body. When position issues happen, try to modify it into scrollable content and position it relative.',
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
              '是否把每个选项的 label 包装到 value 中，会把 Select 的 value 类型从 string 变为 {key: string, label: vNodes, originLabel: any} 的格式, originLabel（3.1） 保持原始类型，如果通过 a-select-option children 构造的节点，该值是是个函数（即 a-select-option 的默认插槽）',
            'en-US':
              'whether to embed label in value, turn the format of value from string to {key: string, label: vNodes, originLabel: any}, originLabel (3.1) maintains the original type. If the node is constructed through a-select-option children, the value is a function (the default slot of a-select-option)',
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
            'en-US': 'Max text length to show',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'menuItemSelectedIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义当前选中的条目图标',
            'en-US': 'menuItemSelectedIcon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义当前选中的条目图标',
            'en-US': 'The custom menuItemSelected icon',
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
        name: 'mode',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'mode',
            'en-US': 'Mode of Select',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置 Select 的模式为多选或标签',
            'en-US': 'Set mode of Select',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'multiple',
                value: 'multiple',
              },
              {
                title: 'tags',
                value: 'tags',
              },
              {
                title: 'combobox',
                value: 'combobox',
              },
            ],
          },
        },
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
            'en-US': 'Specify content to show when no result matches..',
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
        name: 'option',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '通过 option 插槽',
            'en-US': 'option',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '通过 option 插槽，自定义节点',
            'en-US': 'custom render option by slot',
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
        name: 'optionFilterProp',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'optionFilterProp',
            'en-US': 'optionFilterProp',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '搜索时过滤对应的 option 属性，不支持 children',
            'en-US':
              'Which prop value of option will be used for filter if filterOption is true',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'value',
      },
      {
        name: 'optionLabelProp',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'optionLabelProp',
            'en-US': 'optionLabelProp',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '回填到选择框的 Option 的属性值，默认是 Option 的子元素。比如在子元素需要高亮效果时，此值可以设为 value。',
            'en-US':
              'Which prop value of option will render as content of select.',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'options',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'options 数据',
            'en-US': 'Data of the selectOption',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'options 数据，如果设置则不需要手动构造 selectOption 节点',
            'en-US':
              'Data of the selectOption, manual construction work is no longer needed if this property has been set',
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
            'zh-CN': '选择框默认文字',
            'en-US': 'Placeholder of select',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选择框默认文字',
            'en-US': 'Placeholder of select',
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
            'zh-CN': '控制搜索文本',
            'en-US': 'searchValue',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '控制搜索文本',
            'en-US': 'The current input "search" text',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'showArrow',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示下拉小箭头',
            'en-US': 'showArrow',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示下拉小箭头',
            'en-US': 'Whether to show the drop-down arrow',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'showSearch',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '配置是否可搜索',
            'en-US': 'Whether select is searchable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '配置是否可搜索',
            'en-US': 'Whether select is searchable',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选择框大小',
            'en-US': 'Size of Select input',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选择框大小，可选 large small',
            'en-US': 'Size of Select input. default large small',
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
            'zh-CN': 'tagRender',
            'en-US': 'Customize tag render',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '自定义 tag 内容 render，仅在 mode 为 multiple 或 tags 时生效',
            'en-US':
              'Customize tag render, only applies when mode is set to multiple or tags',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'tokenSeparators',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自动分词的分隔符',
            'en-US': 'Separator used to tokenize',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自动分词的分隔符，仅在 mode="tags" 时生效',
            'en-US':
              'Separator used to tokenize, only applies when mode="tags"',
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
        name: 'v-model:value',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定当前选中的条目',
            'en-US': 'Current selected option',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指定当前选中的条目',
            'en-US': 'Current selected option.',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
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
          name: 'onBlur',
          description: {
            type: 'i18n',
            'zh-CN': '失去焦点的时回调',
            'en-US': 'Called when blur',
          },
          template:
            "onBlur(extParams) {\n  // Called when blur\n  console.log('onBlur', extParams)\n}",
        },
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN':
              '选中 option，或 input 的 value 变化（combobox 模式下）时，调用此函数',
            'en-US':
              'Called when select an option or input value change, or value of input is changed in combobox mode',
          },
          template:
            "onChange(extParams) {\n  // Called when select an option or input value change, or value of input is changed in combobox mode\n  console.log('onChange', extParams)\n}",
        },
        {
          name: 'onDeselect',
          description: {
            type: 'i18n',
            'zh-CN':
              '取消选中时调用，参数为选中项的 value (或 key) 值，仅在 multiple 或 tags 模式下生效',
            'en-US':
              "Called when a option is deselected, the params are option's value (or key) . only called for multiple or tags, effective in multiple or tags mode only.",
          },
          template:
            "onDeselect(extParams) {\n  // Called when a option is deselected, the params are option's value (or key) . only called for multiple or tags, effective in multiple or tags mode only.\n  console.log('onDeselect', extParams)\n}",
        },
        {
          name: 'onDropdownVisibleChange',
          description: {
            type: 'i18n',
            'zh-CN': '展开下拉菜单的回调',
            'en-US': 'Call when dropdown open',
          },
          template:
            "onDropdownVisibleChange(extParams) {\n  // Call when dropdown open\n  console.log('onDropdownVisibleChange', extParams)\n}",
        },
        {
          name: 'onFocus',
          description: {
            type: 'i18n',
            'zh-CN': '获得焦点时回调',
            'en-US': 'Called when focus',
          },
          template:
            "onFocus(extParams) {\n  // Called when focus\n  console.log('onFocus', extParams)\n}",
        },
        {
          name: 'onInputKeyDown',
          description: {
            type: 'i18n',
            'zh-CN': '键盘按下时回调',
            'en-US': 'Called when key pressed',
          },
          template:
            "onInputKeyDown(extParams) {\n  // Called when key pressed\n  console.log('onInputKeyDown', extParams)\n}",
        },
        {
          name: 'onMouseenter',
          description: {
            type: 'i18n',
            'zh-CN': '鼠标移入时回调',
            'en-US': 'Called when mouse enter',
          },
          template:
            "onMouseenter(extParams) {\n  // Called when mouse enter\n  console.log('onMouseenter', extParams)\n}",
        },
        {
          name: 'onMouseleave',
          description: {
            type: 'i18n',
            'zh-CN': '鼠标移出时回调',
            'en-US': 'Called when mouse leave',
          },
          template:
            "onMouseleave(extParams) {\n  // Called when mouse leave\n  console.log('onMouseleave', extParams)\n}",
        },
        {
          name: 'onPopupScroll',
          description: {
            type: 'i18n',
            'zh-CN': '下拉列表滚动时的回调',
            'en-US': 'Called when dropdown scrolls',
          },
          template:
            "onPopupScroll(extParams) {\n  // Called when dropdown scrolls\n  console.log('onPopupScroll', extParams)\n}",
        },
        {
          name: 'onSearch',
          description: {
            type: 'i18n',
            'zh-CN': '文本框值变化时回调',
            'en-US': 'Callback function that is fired when input changed.',
          },
          template:
            "onSearch(extParams) {\n  // Callback function that is fired when input changed.\n  console.log('onSearch', extParams)\n}",
        },
        {
          name: 'onSelect',
          description: {
            type: 'i18n',
            'zh-CN': '被选中时调用，参数为选中项的 value (或 key) 值',
            'en-US':
              "Called when a option is selected, the params are option's value (or key) and option instance.",
          },
          template:
            "onSelect(extParams) {\n  // Called when a option is selected, the params are option's value (or key) and option instance.\n  console.log('onSelect', extParams)\n}",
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
        'zh-CN': '选择器',
        'en-US': 'Select',
      },
      screenshot: './screenshots/select.webp',
      schema: {
        componentName: 'ASelect',
        props: {
          style: {
            width: '200px',
          },
          options: [
            {
              value: 'a',
              label: '选项一',
            },
            {
              value: 'b',
              label: '选项二',
            },
          ],
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
