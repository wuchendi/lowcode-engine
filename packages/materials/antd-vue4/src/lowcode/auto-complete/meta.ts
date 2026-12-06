import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (auto-complete); see https://antdv.com/components/auto-complete-cn
const meta = {
  componentName: 'AAutoComplete',
  title: {
    type: 'i18n',
    'zh-CN': '自动完成',
    'en-US': 'AutoComplete',
  },
  description: {
    type: 'i18n',
    'zh-CN': '输入框自动完成功能。',
    'en-US': 'Autocomplete function of input field.',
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
  docUrl: 'https://antdv.com/components/auto-complete-cn',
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
            'zh-CN': '支持清除, 单选模式有效',
            'en-US': 'Show clear button, effective in multiple mode only.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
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
        name: 'backfill',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'backfill',
            'en-US': 'backfill',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '使用键盘选择选项的时候把选中项回填到输入框中',
            'en-US': 'backfill selected item the input when using keyboard',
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
            'zh-CN': '使用插槽自定义清除按钮',
            'en-US': 'clearIcon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '使用插槽自定义清除按钮',
            'en-US': 'Use slot custom clear icon',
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
            'en-US': 'popupClassName',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '下拉菜单的 className 属性',
            'en-US': 'The className of dropdown menu',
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
        name: 'dropdownMenuStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'dropdownMenuStyle',
            'en-US': 'dropdownMenuStyle',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'dropdown 菜单自定义样式',
            'en-US': 'additional style applied to dropdown menu',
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
        name: 'options',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自动完成的数据源',
            'en-US': 'Data source for autocomplete',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自动完成的数据源',
            'en-US': 'Data source for autocomplete',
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
            'zh-CN': '输入框提示',
            'en-US': 'Placeholder of input',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框提示',
            'en-US': 'placeholder of input',
          },
        },
        setter: 'StringSetter',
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
        name: 'v-model:value',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定当前选中的条目',
            'en-US': 'Selected option',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指定当前选中的条目',
            'en-US': 'selected option',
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
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onBlur',
          description: {
            type: 'i18n',
            'zh-CN': '失去焦点时的回调',
            'en-US': 'Called when leaving the component.',
          },
          template:
            "onBlur(extParams) {\n  // Called when leaving the component.\n  console.log('onBlur', extParams)\n}",
        },
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '选中 option，或 input 的 value 变化时，调用此函数',
            'en-US':
              'Called when select an option or input value change, or value of input is changed',
          },
          template:
            "onChange(extParams) {\n  // Called when select an option or input value change, or value of input is changed\n  console.log('onChange', extParams)\n}",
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
            'zh-CN': '获得焦点时的回调',
            'en-US': 'Called when entering the component',
          },
          template:
            "onFocus(extParams) {\n  // Called when entering the component\n  console.log('onFocus', extParams)\n}",
        },
        {
          name: 'onSearch',
          description: {
            type: 'i18n',
            'zh-CN': '搜索补全项的时候调用',
            'en-US': 'Called when searching items.',
          },
          template:
            "onSearch(extParams) {\n  // Called when searching items.\n  console.log('onSearch', extParams)\n}",
        },
        {
          name: 'onSelect',
          description: {
            type: 'i18n',
            'zh-CN': '被选中时调用，参数为选中项的 value 值',
            'en-US':
              "Called when a option is selected. param is option's value and option instance.",
          },
          template:
            "onSelect(extParams) {\n  // Called when a option is selected. param is option's value and option instance.\n  console.log('onSelect', extParams)\n}",
        },
        {
          name: 'onClear',
          description: {
            type: 'i18n',
            'zh-CN': '清除内容时回调',
            'en-US': 'Called when clear',
          },
          template:
            "onClear(extParams) {\n  // Called when clear\n  console.log('onClear', extParams)\n}",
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
        'zh-CN': '自动完成',
        'en-US': 'AutoComplete',
      },
      screenshot: './screenshots/auto-complete.webp',
      schema: {
        componentName: 'AAutoComplete',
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
