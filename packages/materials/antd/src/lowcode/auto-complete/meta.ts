import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (auto-complete); see https://ant.design/components/auto-complete-cn
const meta = {
  componentName: 'AutoComplete',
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
  docUrl: 'https://ant.design/components/auto-complete-cn',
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
            'en-US': 'If backfill selected item the input when using keyboard',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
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
            'zh-CN': '是否默认高亮第一个选项',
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
        name: 'defaultValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定默认选中的条目',
            'en-US': 'Initial selected option',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指定默认选中的条目',
            'en-US': 'Initial selected option',
          },
        },
        setter: 'StringSetter',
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
        defaultValue: true,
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
              'Parent node of the dropdown. Default to body, if you encountered positioning problems during scroll, try changing to the scrollable area and position relative to it. Example',
          },
        },
        setter: 'FunctionSetter',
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
        name: 'options',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '数据化配置选项内容',
            'en-US': 'Select options',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '数据化配置选项内容，相比 jsx 定义会获得更好的渲染性能',
            'en-US': 'Select options. Will get better perf than jsx definition',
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
            'en-US': 'The placeholder of input',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框提示',
            'en-US': 'The placeholder of input',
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
            'zh-CN': '搜索配置',
            'en-US': 'Search for configuration',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '搜索配置',
            'en-US': 'search for configuration',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '控件大小',
            'en-US': 'size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '控件大小',
            'en-US': 'The size of the input box',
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
            'zh-CN': '自定义后缀',
            'en-US': 'The custom suffix',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义后缀',
            'en-US': 'The custom suffix',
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
            'en-US': 'Selected option',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指定当前选中的条目',
            'en-US': 'Selected option',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'variant',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '形态变体',
            'en-US': 'Variants of input',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '形态变体',
            'en-US': 'Variants of input',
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
          name: 'onBlur',
          description: {
            type: 'i18n',
            'zh-CN': '失去焦点时的回调',
            'en-US': 'Called when leaving the component',
          },
          template:
            "onBlur(...args) {\n  // Called when leaving the component\n  console.log('onBlur', ...args)\n}",
        },
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '选中 option，或 input 的 value 变化时，调用此函数',
            'en-US':
              'Called when selecting an option or changing an input value',
          },
          template:
            "onChange(...args) {\n  // Called when selecting an option or changing an input value\n  console.log('onChange', ...args)\n}",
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
          name: 'onFocus',
          description: {
            type: 'i18n',
            'zh-CN': '获得焦点时的回调',
            'en-US': 'Called when entering the component',
          },
          template:
            "onFocus(...args) {\n  // Called when entering the component\n  console.log('onFocus', ...args)\n}",
        },
        {
          name: 'onSelect',
          description: {
            type: 'i18n',
            'zh-CN': '被选中时调用，参数为选中项的 value 值',
            'en-US':
              "Called when a option is selected. param is option's value and option instance",
          },
          template:
            "onSelect(...args) {\n  // Called when a option is selected. param is option's value and option instance\n  console.log('onSelect', ...args)\n}",
        },
        {
          name: 'onClear',
          description: {
            type: 'i18n',
            'zh-CN': '清除内容时的回调',
            'en-US': 'Called when clear',
          },
          template:
            "onClear(...args) {\n  // Called when clear\n  console.log('onClear', ...args)\n}",
        },
        {
          name: 'onInputKeyDown',
          description: {
            type: 'i18n',
            'zh-CN': '按键按下时回调',
            'en-US': 'Called when key pressed',
          },
          template:
            "onInputKeyDown(...args) {\n  // Called when key pressed\n  console.log('onInputKeyDown', ...args)\n}",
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
        componentName: 'AutoComplete',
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
