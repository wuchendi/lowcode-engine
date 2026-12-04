import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (select); see https://ant.design/components/select-cn
const meta = {
  componentName: 'Select',
  title: '选择器',
  group: 'Ant Design 组件',
  category: '数据录入',
  docUrl: 'https://ant.design/components/select-cn',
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
          tip: '是否显示清除按钮',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'autoComplete',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'autoComplete',
            'en-US': 'autoComplete',
          },
          tip: '输入框的 HTML autocomplete 属性',
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'new-password',
      },
      {
        name: 'defaultActiveFirstOption',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否默认高亮第一个选项',
            'en-US': 'defaultActiveFirstOption',
          },
          tip: '是否默认高亮第一个选项',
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
          tip: '是否默认展开下拉菜单',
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
          tip: '指定默认选中的条目',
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
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用',
            'en-US': 'disabled',
          },
          tip: '是否禁用',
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
          tip: '下拉菜单和选择器同宽。默认将设置 min-width，当值小于选择框宽度时会被忽略。false 时会关闭虚拟滚动',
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
            'en-US': 'popupRender',
          },
          tip: '自定义下拉框内容',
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
            'en-US': 'fieldNames',
          },
          tip: '自定义节点 label、value、options、groupLabel 的字段',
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
          tip: '菜单渲染父节点。默认渲染到 body 上，如果你遇到菜单滚动定位问题，试试修改为滚动的区域，并相对其定位。示例',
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
          tip: '是否把每个选项的 label 包装到 value 中，会把 Select 的 value 类型从 string 变为 { value: string, label: ReactNode } 的格式',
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
            'en-US': 'listHeight',
          },
          tip: '设置弹窗滚动高度',
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 256,
      },
      {
        name: 'loading',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '加载中状态',
            'en-US': 'loading',
          },
          tip: '加载中状态',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'loadingIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义的加载图标',
            'en-US': 'loadingIcon',
          },
          tip: '自定义的加载图标',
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
        name: 'maxCount',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'maxCount',
            'en-US': 'maxCount',
          },
          tip: '指定可选中的最多 items 数量，仅在 mode 为 multiple 或 tags 时生效',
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
          tip: '最多显示多少个 tag，响应式模式会对性能产生损耗',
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
          tip: '隐藏 tag 时显示的内容',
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
          tip: '最大显示的 tag 文本长度',
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'menuItemSelectedIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'menuItemSelectedIcon',
            'en-US': 'menuItemSelectedIcon',
          },
          tip: '自定义多选时当前选中的条目图标',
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
        name: 'mode',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'mode',
            'en-US': 'mode',
          },
          tip: '设置 Select 的模式为多选或标签',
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
          tip: '当下拉列表为空时显示的内容',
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
          tip: '是否展开下拉菜单',
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'optionLabelProp',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'optionLabelProp',
            'en-US': 'optionLabelProp',
          },
          tip: '回填到选择框的 Option 的属性值，默认是 Option 的子元素。比如在子元素需要高亮效果时，此值可以设为 value。示例',
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'children',
      },
      {
        name: 'options',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '数据化配置选项内容',
            'en-US': 'options',
          },
          tip: '数据化配置选项内容，相比 jsx 定义会获得更好的渲染性能',
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'optionRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义渲染下拉选项',
            'en-US': 'optionRender',
          },
          tip: '自定义渲染下拉选项',
        },
        setter: [
          {
            componentName: 'NumberSetter',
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
      },
      {
        name: 'placeholder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选择框默认文本',
            'en-US': 'placeholder',
          },
          tip: '选择框默认文本',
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
        name: 'placement',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选择框弹出的位置',
            'en-US': 'placement',
          },
          tip: '选择框弹出的位置',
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
            'en-US': 'prefix',
          },
          tip: '自定义前缀',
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
        name: 'removeIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义的多选框清除图标',
            'en-US': 'removeIcon',
          },
          tip: '自定义的多选框清除图标',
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
            'zh-CN': '配置是否可搜索',
            'en-US': 'showSearch',
          },
          tip: '配置是否可搜索',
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
          tip: '选择框大小',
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
            'en-US': 'status',
          },
          tip: '设置校验状态',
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
            'en-US': 'suffix',
          },
          tip: '自定义的选择框后缀。以防止后缀被用于其他交互，替换的后缀默认不会响应展开、收缩事件，可以通过添加 pointer-events: none 样式透传。',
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
          tip: '自定义 tag 内容 render，仅在 mode 为 multiple 或 tags 时生效',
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
        name: 'labelRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'labelRender',
            'en-US': 'labelRender',
          },
          tip: '自定义当前选中的 label 内容 render （LabelInValueType的定义见 LabelInValueType）',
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
        name: 'tokenSeparators',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'tokenSeparators',
            'en-US': 'tokenSeparators',
          },
          tip: '自动分词的分隔符或自定义分词函数，仅在 mode="tags" 或 mode="multiple" 时生效',
        },
        setter: [
          {
            componentName: 'StringSetter',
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
        name: 'value',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定当前选中的条目',
            'en-US': 'value',
          },
          tip: '指定当前选中的条目，多选时为一个数组。（value 数组引用未变化时，Select 不会更新）',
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
        name: 'variant',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '形态变体',
            'en-US': 'variant',
          },
          tip: '形态变体',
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
            'zh-CN': ' false 时关闭虚拟滚动',
            'en-US': 'virtual',
          },
          tip: '设置 false 时关闭虚拟滚动',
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
          name: 'onActive',
          description: '键盘和鼠标交互时触发',
          template:
            "onActive(...args) {\n  // 键盘和鼠标交互时触发\n  console.log('onActive', ...args)\n}",
        },
        {
          name: 'onBlur',
          description: '失去焦点时回调',
          template:
            "onBlur(...args) {\n  // 失去焦点时回调\n  console.log('onBlur', ...args)\n}",
        },
        {
          name: 'onChange',
          description: '选中 option，或 input 的 value 变化时，调用此函数',
          template:
            "onChange(...args) {\n  // 选中 option，或 input 的 value 变化时，调用此函数\n  console.log('onChange', ...args)\n}",
        },
        {
          name: 'onClear',
          description: '清除内容时回调',
          template:
            "onClear(...args) {\n  // 清除内容时回调\n  console.log('onClear', ...args)\n}",
        },
        {
          name: 'onDeselect',
          description:
            '取消选中时调用，参数为选中项的 value (或 key) 值，仅在 multiple 或 tags 模式下生效',
          template:
            "onDeselect(...args) {\n  // 取消选中时调用，参数为选中项的 value (或 key) 值，仅在 multiple 或 tags 模式下生效\n  console.log('onDeselect', ...args)\n}",
        },
        {
          name: 'onOpenChange',
          description: '展开下拉菜单的回调',
          template:
            "onOpenChange(...args) {\n  // 展开下拉菜单的回调\n  console.log('onOpenChange', ...args)\n}",
        },
        {
          name: 'onFocus',
          description: '获得焦点时回调',
          template:
            "onFocus(...args) {\n  // 获得焦点时回调\n  console.log('onFocus', ...args)\n}",
        },
        {
          name: 'onInputKeyDown',
          description: '按键按下时回调',
          template:
            "onInputKeyDown(...args) {\n  // 按键按下时回调\n  console.log('onInputKeyDown', ...args)\n}",
        },
        {
          name: 'onPopupScroll',
          description: '下拉列表滚动时的回调',
          template:
            "onPopupScroll(...args) {\n  // 下拉列表滚动时的回调\n  console.log('onPopupScroll', ...args)\n}",
        },
        {
          name: 'onSelect',
          description: '被选中时调用，参数为选中项的 value (或 key) 值',
          template:
            "onSelect(...args) {\n  // 被选中时调用，参数为选中项的 value (或 key) 值\n  console.log('onSelect', ...args)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: '选择器',
      screenshot: './screenshots/select.webp',
      schema: {
        componentName: 'Select',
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
