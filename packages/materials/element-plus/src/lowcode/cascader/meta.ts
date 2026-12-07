import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (cascader); see https://element-plus.org/zh-CN/component/cascader.html
const meta = {
  componentName: 'ElCascader',
  title: {
    type: 'i18n',
    'zh-CN': '级联选择器',
    'en-US': 'Cascader',
  },
  description: {
    type: 'i18n',
    'zh-CN':
      '当一个数据集合有清晰的层级结构时，可通过级联选择器逐级查看并选择。',
    'en-US':
      'If the options have a clear hierarchical structure, Cascader can be used to view and select them.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '表单组件',
    'en-US': 'Form',
  },
  docUrl: 'https://element-plus.org/zh-CN/component/cascader.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选中项绑定值',
            'en-US': 'Binding value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选中项绑定值',
            'en-US': 'binding value',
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
        name: 'options',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选项的数据源',
            'en-US': 'Data of the options',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '选项的数据源， value 和 label 可以通过 CascaderProps 自定义.',
            'en-US':
              'data of the options, the key of value and label can be customize by CascaderProps.',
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
        name: 'props',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '配置选项',
            'en-US': 'Configuration options',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '配置选项, 请参阅下面 CascaderProps 表。',
            'en-US':
              'configuration options, see the following CascaderProps table.',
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
            'zh-CN': '尺寸',
            'en-US': 'Size of input',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '尺寸',
            'en-US': 'size of input',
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
      },
      {
        name: 'placeholder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框占位文本',
            'en-US': 'Placeholder of input',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框占位文本',
            'en-US': 'placeholder of input',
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
            'en-US': 'Whether Cascader is disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用',
            'en-US': 'whether Cascader is disabled',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'clearable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否支持清空选项',
            'en-US': 'clearable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否支持清空选项',
            'en-US': 'whether selected value can be cleared',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'clearIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义清除图标',
            'en-US': 'Custom clear icon component',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义清除图标',
            'en-US': 'custom clear icon component',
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
        name: 'showAllLevels',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'showAllLevels',
            'en-US': 'showAllLevels',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框中是否显示选中值的完整路径',
            'en-US':
              'whether to display all levels of the selected value in the input',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'collapseTags',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '多选模式下是否折叠Tag',
            'en-US': 'collapseTags',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '多选模式下是否折叠Tag',
            'en-US': 'whether to collapse tags in multiple selection mode',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'collapseTagsTooltip',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当鼠标悬停于折叠标签的文本时',
            'en-US': 'collapseTagsTooltip',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '当鼠标悬停于折叠标签的文本时，是否显示所有选中的标签。要使用此属性，collapse-tags属性必须设定为 true',
            'en-US':
              'whether show all selected tags when mouse hover text of collapse-tags. To use this, collapse-tags must be true',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'maxCollapseTagsTooltipHeight',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'maxCollapseTagsTooltipHeight',
            'en-US': 'maxCollapseTagsTooltipHeight',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'collapse tags 的最大高度',
            'en-US': 'max height of collapse-tags tooltip.',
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
        name: 'separator',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '用于分隔选项的字符',
            'en-US': 'Option label separator',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '用于分隔选项的字符',
            'en-US': 'option label separator',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'filterable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '该选项是否可以被搜索',
            'en-US': 'filterable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '该选项是否可以被搜索',
            'en-US': 'whether the options can be searched',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'filterMethod',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义搜索逻辑',
            'en-US': 'Customize search logic',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '自定义搜索逻辑，第一个参数是node，第二个参数是keyword，返回的布尔值表示是否保留该选项',
            'en-US':
              'customize search logic, the first parameter is node, the second is keyword, and need return a boolean value indicating whether it hits.',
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
        name: 'debounce',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'debounce',
            'en-US': 'debounce',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '搜索关键词正在输入时的去抖延迟，单位为毫秒',
            'en-US':
              'debounce delay when typing filter keyword, in milliseconds',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 300,
      },
      {
        name: 'beforeFilter',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '过滤函数调用前',
            'en-US': 'beforeFilter',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '过滤函数调用前，所要调用的钩子函数，该函数接收要过滤的值作为参数。如果该函数的返回值是 false 或者是一个被拒绝的 Promise，那么接下来的过滤逻辑便不会执行。',
            'en-US':
              'hook function before filtering with the value to be filtered as its parameter. If false is returned or a Promise is returned and then is rejected, filtering will be aborted',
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
        name: 'popperClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'popperClass',
            'en-US': 'popperClass',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Cascader 下拉菜单和标签提示的自定义类名',
            'en-US':
              "custom class name for Cascader's dropdown and tags' tooltip",
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'popperStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'popperStyle',
            'en-US': 'popperStyle',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Cascader 下拉菜单和标签提示的自定义样式',
            'en-US': "custom style for Cascader's dropdown and tags' tooltip",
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
        name: 'teleported',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'teleported',
            'en-US': 'teleported',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '弹层是否使用 teleport',
            'en-US': 'whether cascader popup is teleported',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'effect',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'tooltip 主题',
            'en-US': 'Tooltip theme',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'tooltip 主题，内置了 dark / light 两种',
            'en-US': 'tooltip theme, built-in theme: dark / light',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'dark',
                value: 'dark',
              },
              {
                title: 'light',
                value: 'light',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'light',
      },
      {
        name: 'tagType',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标签类型',
            'en-US': 'Tag type',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标签类型',
            'en-US': 'tag type',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'success',
                value: 'success',
              },
              {
                title: 'info',
                value: 'info',
              },
              {
                title: 'warning',
                value: 'warning',
              },
              {
                title: 'danger',
                value: 'danger',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'info',
      },
      {
        name: 'tagEffect',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'tagEffect',
            'en-US': 'Tag effect',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'tag effect',
            'en-US': 'tag effect',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'light',
                value: 'light',
              },
              {
                title: 'dark',
                value: 'dark',
              },
              {
                title: 'plain',
                value: 'plain',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'light',
      },
      {
        name: 'validateEvent',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入时是否触发表单的校验',
            'en-US': 'validateEvent',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入时是否触发表单的校验',
            'en-US': 'whether to trigger form validation',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'maxCollapseTags',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'maxCollapseTags',
            'en-US': 'maxCollapseTags',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '需要显示的 Tag 的最大数量要使用此功能，collapse-tags的值必须为true',
            'en-US':
              'The max tags number to be shown. To use this, collapse-tags must be true',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 1,
      },
      {
        name: 'emptyValues',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '组件的空值配置',
            'en-US': 'Empty values of component',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '组件的空值配置， 参考config-provider',
            'en-US': 'empty values of component, see config-provider',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'valueOnClear',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '清空选项的值',
            'en-US': 'Clear return value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '清空选项的值， 参考config-provider',
            'en-US': 'clear return value, see config-provider',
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
            componentName: 'BoolSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'persistent',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'persistent',
            'en-US': 'persistent',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '当下拉框未被激活并且persistent设置为false，下拉框容器会被删除。',
            'en-US':
              'when dropdown is inactive and persistent is false, dropdown will be destroyed',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'fallbackPlacements',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'fallbackPlacements',
            'en-US': 'fallbackPlacements',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Tooltip 可用的 positions 请查看popper.js 文档',
            'en-US': 'list of possible positions for Tooltip popper.js',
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
        name: 'placement',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '下拉框出现的位置',
            'en-US': 'Position of dropdown',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '下拉框出现的位置',
            'en-US': 'position of dropdown',
          },
        },
        setter: {
          componentName: 'SelectSetter',
          props: {
            options: [
              {
                title: 'top',
                value: 'top',
              },
              {
                title: 'top-start',
                value: 'top-start',
              },
              {
                title: 'top-end',
                value: 'top-end',
              },
              {
                title: 'bottom',
                value: 'bottom',
              },
              {
                title: 'bottom-start',
                value: 'bottom-start',
              },
              {
                title: 'bottom-end',
                value: 'bottom-end',
              },
              {
                title: 'left',
                value: 'left',
              },
              {
                title: 'left-start',
                value: 'left-start',
              },
              {
                title: 'left-end',
                value: 'left-end',
              },
              {
                title: 'right',
                value: 'right',
              },
              {
                title: 'right-start',
                value: 'right-start',
              },
              {
                title: 'right-end',
                value: 'right-end',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'bottom-start',
      },
      {
        name: 'showCheckedStrategy',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '多选模式下已选节点的展示策略',
            'en-US': 'showCheckedStrategy',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '多选模式下已选节点的展示策略。当你想让显示更简洁时，使用 parent。当你想显示每个子项时，使用 child。',
            'en-US':
              'strategy for displaying checked nodes in multiple selection mode. Use parent when you want things tidy. Use child when every single item matters',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'parent',
                value: 'parent',
              },
              {
                title: 'child',
                value: 'child',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'child',
      },
      {
        name: 'virtualScroll',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否为大数据启用虚拟滚动',
            'en-US': 'virtualScroll',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否为大数据启用虚拟滚动',
            'en-US': 'whether to enable virtual scrolling for large data',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'fitInputWidth',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'fitInputWidth',
            'en-US': 'fitInputWidth',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '建议面板的宽度是否与输入框一致；如果值为 number，则宽度为固定值。',
            'en-US':
              'whether the width of the suggestion panel is the same as the input, if the value is number, then the width is fixed',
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
        name: 'itemSize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '虚拟滚动的节点高度',
            'en-US': 'itemSize',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '虚拟滚动的节点高度 (px)',
            'en-US': 'node height for virtual scrolling (px)',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 34,
      },
      {
        name: 'height',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '虚拟滚动的菜单高度',
            'en-US': 'height',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '虚拟滚动的菜单高度 (px)',
            'en-US': 'menu height for virtual scrolling (px)',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 204,
      },
      {
        name: 'empty',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '无匹配选项时的内容',
            'en-US': 'empty',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '无匹配选项时的内容',
            'en-US': 'content when there is no matched options.',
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
        name: 'prefix',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框头部内容',
            'en-US': 'Content as Input prefix',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框头部内容',
            'en-US': 'content as Input prefix',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'element-plus',
              component: 'ElSvgIcon',
              nameProp: 'name',
              wrapper: 'ElIcon',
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
      },
      {
        name: 'suggestion-item',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '搜索时自定义建议项内容',
            'en-US': 'suggestion-item',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '搜索时自定义建议项内容',
            'en-US': 'custom content for suggestion item when searching',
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
        name: 'tag',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义tag样式',
            'en-US': 'Custom tags style',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义tag样式',
            'en-US': 'custom tags style',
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
        name: 'header',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '下拉列表顶部的内容',
            'en-US': 'header',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '下拉列表顶部的内容',
            'en-US': 'content at the top of the dropdown',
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
        name: 'footer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '下拉列表底部的内容',
            'en-US': 'footer',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '下拉列表底部的内容',
            'en-US': 'content at the bottom of the dropdown',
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
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '当绑定值变化时触发的事件',
            'en-US': 'triggers when the binding value changes',
          },
          template:
            "onChange(...args, extParams) {\n  // triggers when the binding value changes\n  console.log('onChange', ...args)\n}",
        },
        {
          name: 'onExpandChange',
          description: {
            type: 'i18n',
            'zh-CN': '当展开节点发生变化时触发',
            'en-US': 'triggers when expand option changes',
          },
          template:
            "onExpandChange(...args, extParams) {\n  // triggers when expand option changes\n  console.log('onExpandChange', ...args)\n}",
        },
        {
          name: 'onBlur',
          description: {
            type: 'i18n',
            'zh-CN': '当失去焦点时触发',
            'en-US': 'triggers when Cascader blurs',
          },
          template:
            "onBlur(...args, extParams) {\n  // triggers when Cascader blurs\n  console.log('onBlur', ...args)\n}",
        },
        {
          name: 'onFocus',
          description: {
            type: 'i18n',
            'zh-CN': '当获得焦点时触发',
            'en-US': 'triggers when Cascader focuses',
          },
          template:
            "onFocus(...args, extParams) {\n  // triggers when Cascader focuses\n  console.log('onFocus', ...args)\n}",
        },
        {
          name: 'onClear',
          description: {
            type: 'i18n',
            'zh-CN': '可清空的单选模式下用户点击清空按钮时触发',
            'en-US':
              'triggers when the clear icon is clicked in a clearable Select',
          },
          template:
            "onClear(...args, extParams) {\n  // triggers when the clear icon is clicked in a clearable Select\n  console.log('onClear', ...args)\n}",
        },
        {
          name: 'onVisibleChange',
          description: {
            type: 'i18n',
            'zh-CN': '下拉框出现/隐藏时触发',
            'en-US': 'triggers when the dropdown appears/disappears',
          },
          template:
            "onVisibleChange(...args, extParams) {\n  // triggers when the dropdown appears/disappears\n  console.log('onVisibleChange', ...args)\n}",
        },
        {
          name: 'onRemoveTag',
          description: {
            type: 'i18n',
            'zh-CN': '在多选模式下，移除Tag时触发',
            'en-US': 'triggers when remove tag in multiple selection mode',
          },
          template:
            "onRemoveTag(...args, extParams) {\n  // triggers when remove tag in multiple selection mode\n  console.log('onRemoveTag', ...args)\n}",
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
        'zh-CN': '级联选择器',
        'en-US': 'Cascader',
      },
      screenshot: './screenshots/cascader.webp',
      schema: {
        componentName: 'ElCascader',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
