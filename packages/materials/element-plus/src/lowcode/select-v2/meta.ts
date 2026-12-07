import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (select-v2); see https://element-plus.org/zh-CN/component/select-v2.html
const meta = {
  componentName: 'ElSelectV2',
  title: {
    type: 'i18n',
    'zh-CN': '虚拟化选择器',
    'en-US': 'Virtualized Select',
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
  docUrl: 'https://element-plus.org/zh-CN/component/select-v2.html',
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
            componentName: 'BoolSetter',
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
              '选项的数据源， value 的 key 和 label 可以通过 props自定义.',
            'en-US':
              'data of the options, the key of value and label can be customize by props',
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
        name: 'multiple',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否多选',
            'en-US': 'Is multiple',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否多选',
            'en-US': 'is multiple',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用',
            'en-US': 'Is disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用',
            'en-US': 'is disabled',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'valueKey',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'valueKey',
            'en-US': 'valueKey',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '作为 value 唯一标识的键名，绑定值为对象类型时必填',
            'en-US':
              'unique identity key name for value, required when value is an object',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'value',
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '组件大小',
            'en-US': 'Size of component',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '组件大小',
            'en-US': 'size of component',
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
        name: 'clearable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否可以清空选项',
            'en-US': 'clearable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否可以清空选项',
            'en-US': 'whether select can be cleared',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'clearIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义清除图标',
            'en-US': 'Custom clear icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义清除图标',
            'en-US': 'custom clear icon',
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
        name: 'collapseTags',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'collapseTags',
            'en-US': 'collapseTags',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '多选时是否将选中值按文字的形式展示',
            'en-US':
              'whether to collapse tags to a text when multiple selecting',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'multipleLimit',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '多选时可被选择的最大数目',
            'en-US': 'multipleLimit',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '多选时可被选择的最大数目。当被设置为0时，可被选择的数目不设限。',
            'en-US':
              'maximum number of options user can select when multiple is true. No limit when set to 0',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'id',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '原生 input 的 id',
            'en-US': 'Native input id input',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '原生 input 的 id',
            'en-US': 'native input id input',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'name',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选择器的原生name属性',
            'en-US': 'name',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选择器的原生name属性',
            'en-US': 'the name attribute of select input',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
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
        name: 'autocomplete',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自动完成选择输入',
            'en-US': 'Autocomplete of select input',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自动完成选择输入',
            'en-US': 'autocomplete of select input',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'off',
      },
      {
        name: 'placeholder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '占位文字',
            'en-US': 'Placeholder',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '占位文字',
            'en-US': 'placeholder',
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
            'zh-CN': 'Select 组件是否可筛选',
            'en-US': 'Whether Select is filterable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Select 组件是否可筛选',
            'en-US': 'whether Select is filterable',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'allowCreate',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否允许创建新条目',
            'en-US': 'allowCreate',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '是否允许创建新条目，当使用该属性时，filterable必须设置为true',
            'en-US':
              'whether creating new items is allowed. To use this, filterable must be true',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'filterMethod',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'filterMethod',
            'en-US': 'Custom filter method',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '自定义筛选方法的第一个参数是当前输入的值。当filterable设置为 true 时才会生效',
            'en-US':
              'custom filter method, the first parameter is the current input value. To use this, filterable must be true method',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'loading',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否从远程加载数据',
            'en-US': 'loading',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否从远程加载数据',
            'en-US': 'whether Select is loading data from server',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'loadingText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '从服务器加载数据时显示的文本',
            'en-US': 'loadingText',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '从服务器加载数据时显示的文本，默认为“Loading”',
            'en-US':
              "displayed text while loading data from server, default is 'Loading'",
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'reserveKeyword',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '筛选时',
            'en-US': 'reserveKeyword',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '筛选时，是否在选择选项后保留关键字',
            'en-US':
              'whether reserve the keyword after select filtered option.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'defaultFirstOption',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否在输入框按下回车时',
            'en-US': 'defaultFirstOption',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '是否在输入框按下回车时，选择第一个匹配项。需配合 filterable 或 remote 使用',
            'en-US':
              'select first matching option on enter key. Use with filterable or remote',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'noMatchText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '搜索条件无匹配时显示的文字',
            'en-US': 'noMatchText',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '搜索条件无匹配时显示的文字，也可以使用 empty 插槽设置，默认是 “No matching data&#39;”',
            'en-US':
              "displayed text when no data matches the filtering query, you can also use slot empty, default is 'No matching data'",
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'noDataText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当在没有数据时显示的文字',
            'en-US': 'noDataText',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '当在没有数据时显示的文字，你同时可以使用empty插槽进行设置。',
            'en-US':
              'displayed text when there is no options, you can also use slot empty',
          },
        },
        setter: 'StringSetter',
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
            'zh-CN': 'Select 下拉菜单和标签提示的自定义类名',
            'en-US':
              "custom class name for Select's dropdown and tags' tooltip",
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
        name: 'popperStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'popperStyle',
            'en-US': 'popperStyle',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Select 下拉菜单和标签提示的自定义样式',
            'en-US': "custom style for Select's dropdown and tags' tooltip",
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
            'zh-CN': '是否使用 teleport',
            'en-US': 'teleported',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '是否使用 teleport。设置成 true则会被追加到 append-to 的位置',
            'en-US':
              'whether select dropdown is teleported, if true it will be teleported to where append-to sets',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'appendTo',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'appendTo',
            'en-US': 'appendTo',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '下拉框挂载到哪个 DOM 元素',
            'en-US': 'which element the select dropdown appends to',
          },
        },
        setter: 'StringSetter',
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
              '当下拉选择器未被激活并且persistent设置为false，选择器会被删除。',
            'en-US':
              'when select dropdown is inactive and persistent is false, select dropdown will be destroyed',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'popperOptions',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'popperOptions',
            'en-US': 'Popper',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'popper.js parameters',
            'en-US': 'popper.js parameters',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'automaticDropdown',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '对于不可搜索的 Select',
            'en-US': 'For non-filterable Select',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '对于不可搜索的 Select，是否在输入框获得焦点后自动弹出选项菜单',
            'en-US':
              'for non-filterable Select, this prop decides if the option menu pops up when the input is focused',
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
              '无论下拉框的宽度是否与输入框相同，如果值为number，则宽度是固定的。',
            'en-US':
              'whether the width of the dropdown is the same as the input, if the value is number, then the width is fixed',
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
        name: 'suffixIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义后缀图标组件',
            'en-US': 'Custom suffix icon component',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义后缀图标组件',
            'en-US': 'custom suffix icon component',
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
        name: 'height',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '下拉菜单的高度',
            'en-US': 'height',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '下拉菜单的高度，每一个选项为34px',
            'en-US': 'The height of the dropdown panel, 34px for each item',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 274,
      },
      {
        name: 'itemHeight',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '下拉项的高度',
            'en-US': 'itemHeight',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '下拉项的高度',
            'en-US': 'The height of the dropdown item',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 34,
      },
      {
        name: 'estimatedOptionHeight',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '控制虚拟列表大小模式',
            'en-US': 'estimatedOptionHeight',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '控制虚拟列表大小模式：如果未定义，则列表使用来自 item-height 的固定项目高度；如果提供，则列表使用动态项目大小，并将此值作为估计的项目高度。',
            'en-US':
              'Controls virtual-list sizing mode: if undefined, the list uses fixed item height from item-height; if provided, the list uses dynamic item sizing and this value as the estimated item height.',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'scrollbarAlwaysOn',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否总是展示滚动条',
            'en-US': 'scrollbarAlwaysOn',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否总是展示滚动条',
            'en-US': 'Controls whether the scrollbar is always displayed',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'remote',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否从服务器获取数据',
            'en-US': 'remote',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否从服务器获取数据',
            'en-US': 'whether search data from server',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'debounce',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '远程搜索时的防抖延迟',
            'en-US': 'debounce',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '远程搜索时的防抖延迟（以毫秒为单位）',
            'en-US': 'debounce delay during remote search, in milliseconds',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 300,
      },
      {
        name: 'remoteMethod',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当输入值发生变化时触发的函数',
            'en-US': 'remoteMethod',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '当输入值发生变化时触发的函数。它的参数就是当前的输入值。当filterable设置为 true 时才会生效',
            'en-US':
              'function that gets called when the input value changes. Its parameter is the current input value. To use this, filterable must be true',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'remoteShowSuffix',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'remoteShowSuffix',
            'en-US': 'remoteShowSuffix',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'in remote search method show suffix icon',
            'en-US': 'in remote search method show suffix icon',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'validateEvent',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否触发表单验证',
            'en-US': 'validateEvent',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否触发表单验证',
            'en-US': 'whether to trigger form validation',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'offset',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '下拉面板偏移量',
            'en-US': 'Offset of the dropdown',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '下拉面板偏移量',
            'en-US': 'offset of the dropdown',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 12,
      },
      {
        name: 'showArrow',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '下拉菜单的内容是否有箭头',
            'en-US': 'showArrow',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '下拉菜单的内容是否有箭头',
            'en-US': 'whether the dropdown has an arrow',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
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
        name: 'fallbackPlacements',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'fallbackPlacements',
            'en-US': 'fallbackPlacements',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'dropdown 可用的 positions 请查看popper.js 文档',
            'en-US': 'list of possible positions for dropdown popper.js',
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
              '当鼠标悬停于折叠标签的文本时，是否显示所有选中的标签。要使用此功能，collapse-tags的值必须为true',
            'en-US':
              'whether show all selected tags when mouse hover text of collapse-tags. To use this, collapse-tags must be true',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'tagTooltip',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '折叠标签工具提示的配置对象',
            'en-US': 'tagTooltip',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '折叠标签工具提示的配置对象。要使用此项， collapse-tags 和 collapse-tags-tooltip 必须为 true',
            'en-US':
              'configuration object for the collapse-tags tooltip. To use this, collapse-tags and collapse-tags-tooltip must be true',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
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
              '需要显示的 Tag 的最大数量。只有当 collapse-tags 设置为 true 时才会生效。',
            'en-US':
              'The max tags number to be shown. To use this, collapse-tags must be true',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 1,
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
            'zh-CN': '标签效果',
            'en-US': 'Tag effect',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标签效果',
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
        name: 'ariaLabel',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'ariaLabel',
            'en-US': 'ariaLabel',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '等价于原生 input aria-label 属性',
            'en-US': 'same as aria-label in native input',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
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
        name: 'tabindex',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'tabindex',
            'en-US': 'Tabindex for input',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'input 的 tabindex',
            'en-US': 'tabindex for input',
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
      {
        name: 'empty',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义当选项为空时的内容',
            'en-US': 'empty',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义当选项为空时的内容',
            'en-US': 'content when options is empty',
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
            'zh-CN': '输入框的前缀',
            'en-US': 'Prefix content of input',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框的前缀',
            'en-US': 'prefix content of input',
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
        name: 'tag',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'tag',
            'en-US': 'Content as Select tag',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '作为 Select 组件的内容时，子标签 data、selectDisabled 和 deleteTag 是在版本 2.10.3 中新增的。',
            'en-US':
              'content as Select tag, subTags data, selectDisabled and deleteTag introduced in ^(2.10.3)',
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
        name: 'label',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'label',
            'en-US': 'Content as Select label',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'select 组件自定义标签内容 index 引入于2.11.2',
            'en-US': 'content as Select label. index introduced in ^(2.11.2)',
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
            'zh-CN': '当所选值更改时触发，参数是当前选中的值',
            'en-US':
              'triggers when the selected value changes, the param is current selected value',
          },
          template:
            "onChange(...args, extParams) {\n  // triggers when the selected value changes, the param is current selected value\n  console.log('onChange', ...args)\n}",
        },
        {
          name: 'onVisibleChange',
          description: {
            type: 'i18n',
            'zh-CN':
              '当下拉菜单出现/消失时触发器, 当它出现时, 参数将是 true, 否则将是 false',
            'en-US':
              'triggers when the dropdown appears/disappears, the param will be true when it appears, and false otherwise',
          },
          template:
            "onVisibleChange(...args, extParams) {\n  // triggers when the dropdown appears/disappears, the param will be true when it appears, and false otherwise\n  console.log('onVisibleChange', ...args)\n}",
        },
        {
          name: 'onRemoveTag',
          description: {
            type: 'i18n',
            'zh-CN': '当一个标签在多个模式下被移除时触发，参数将被移除标签值',
            'en-US':
              'triggers when a tag is removed in multiple mode, the param is removed tag value',
          },
          template:
            "onRemoveTag(...args, extParams) {\n  // triggers when a tag is removed in multiple mode, the param is removed tag value\n  console.log('onRemoveTag', ...args)\n}",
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
          name: 'onBlur',
          description: {
            type: 'i18n',
            'zh-CN': '当选择器的输入框失去焦点时触发',
            'en-US': 'triggers when Input blurs',
          },
          template:
            "onBlur(...args, extParams) {\n  // triggers when Input blurs\n  console.log('onBlur', ...args)\n}",
        },
        {
          name: 'onFocus',
          description: {
            type: 'i18n',
            'zh-CN': '当选择器的输入框获得焦点时触发',
            'en-US': 'triggers when Input focuses',
          },
          template:
            "onFocus(...args, extParams) {\n  // triggers when Input focuses\n  console.log('onFocus', ...args)\n}",
        },
        {
          name: 'onEndReached',
          description: {
            type: 'i18n',
            'zh-CN': '下拉滚动到结束时触发器',
            'en-US': 'triggers when dropdown scroll reaches an end',
          },
          template:
            "onEndReached(...args, extParams) {\n  // triggers when dropdown scroll reaches an end\n  console.log('onEndReached', ...args)\n}",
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
        'zh-CN': '虚拟化选择器',
        'en-US': 'Virtualized Select',
      },
      screenshot: './screenshots/select-v2.webp',
      schema: {
        componentName: 'ElSelectV2',
        props: {
          options: [],
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
